export interface DiffToken {
    type: 'same' | 'added' | 'removed';
    value: string;
}

export function computeWordDiff(oldText = '', newText = ''): DiffToken[] {
    const oldWords = oldText.trim() ? oldText.trim().split(/\s+/) : [];
    const newWords = newText.trim() ? newText.trim().split(/\s+/) : [];
    const m = oldWords.length;
    const n = newWords.length;

    const dp: number[][] = Array.from({ length: m + 1 }, () => Array<number>(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
            if (oldWords[i] === newWords[j]) {
                dp[i][j] = 1 + dp[i + 1][j + 1];
            } else {
                dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
            }
        }
    }

    const result: DiffToken[] = [];
    let i = 0;
    let j = 0;
    while (i < m && j < n) {
        if (oldWords[i] === newWords[j]) {
            result.push({ type: 'same', value: oldWords[i] });
            i++;
            j++;
        } else if (dp[i + 1][j] >= dp[i][j + 1]) {
            result.push({ type: 'removed', value: oldWords[i] });
            i++;
        } else {
            result.push({ type: 'added', value: newWords[j] });
            j++;
        }
    }
    while (i < m) {
        result.push({ type: 'removed', value: oldWords[i] });
        i++;
    }
    while (j < n) {
        result.push({ type: 'added', value: newWords[j] });
        j++;
    }

    return result;
}

