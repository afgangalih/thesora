<?php

namespace App\Services;

use DOMDocument;
use DOMElement;
use Illuminate\Http\UploadedFile;
use ZipArchive;

class DocxParserService
{
    /**
     * Ekstrak blok heading & paragraf dari file .docx atau .txt secara aman di server.
     *
     * @return array<int, array{type: 'heading'|'paragraph', text: string}>
     */
    public function extractBlocks(UploadedFile $file): array
    {
        $ext = strtolower($file->getClientOriginalExtension());

        if ($ext === 'docx') {
            return $this->parseDocx($file->getRealPath());
        }

        $raw = file_get_contents($file->getRealPath()) ?: '';
        $lines = preg_split('/\R+/', $raw) ?: [];
        $blocks = [];

        foreach ($lines as $line) {
            $text = trim($line);
            if ($text === '') {
                continue;
            }

            $isHeading = (bool) preg_match('/^(BAB\s+[IVX0-9]+|1\.\d|2\.\d|3\.\d|DAFTAR\s+PUSTAKA|ABSTRAK)/i', $text);
            $blocks[] = [
                'type' => $isHeading ? 'heading' : 'paragraph',
                'text' => $text,
            ];
        }

        return $blocks;
    }

    /**
     * @return array<int, array{type: 'heading'|'paragraph', text: string}>
     */
    private function parseDocx(string $filePath): array
    {
        if (! class_exists(ZipArchive::class)) {
            return [];
        }

        $zip = new ZipArchive;
        if ($zip->open($filePath) !== true) {
            return [];
        }

        $xmlContent = $zip->getFromName('word/document.xml');
        $zip->close();

        if (! is_string($xmlContent) || $xmlContent === '') {
            return [];
        }

        $dom = new DOMDocument;
        $prevUseErrors = libxml_use_internal_errors(true);
        $dom->loadXML($xmlContent, LIBXML_NONET | LIBXML_NOERROR | LIBXML_NOWARNING);
        libxml_clear_errors();
        libxml_use_internal_errors($prevUseErrors);

        $blocks = [];
        $paragraphs = $dom->getElementsByTagName('p');

        /** @var DOMElement $pNode */
        foreach ($paragraphs as $pNode) {
            $textParts = [];
            foreach ($pNode->getElementsByTagName('t') as $tNode) {
                $textParts[] = $tNode->textContent;
            }

            $text = trim(implode('', $textParts));
            if ($text === '') {
                continue;
            }

            $styleVal = '';
            $pStyles = $pNode->getElementsByTagName('pStyle');
            if ($pStyles->length > 0 && $pStyles->item(0) instanceof DOMElement) {
                $styleVal = $pStyles->item(0)->getAttribute('w:val');
            }

            $isHeading = (bool) preg_match('/heading|title|bab\s+\d/i', $styleVal)
                || (bool) preg_match('/^(BAB\s+[IVX0-9]+|1\.\d|2\.\d|3\.\d|DAFTAR\s+PUSTAKA|ABSTRAK)/i', $text);

            $blocks[] = [
                'type' => $isHeading ? 'heading' : 'paragraph',
                'text' => $text,
            ];
        }

        return $blocks;
    }
}

