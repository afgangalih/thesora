<?php

namespace App\Policies;

use App\Models\BimbinganItem;
use App\Models\ThesisProject;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;

class ThesisResourcePolicy
{
    public function view(User $user, Model $resource): bool
    {
        return $this->owns($user, $resource);
    }

    public function update(User $user, Model $resource): bool
    {
        return $this->owns($user, $resource);
    }

    public function delete(User $user, Model $resource): bool
    {
        return $this->owns($user, $resource);
    }

    private function owns(User $user, Model $resource): bool
    {
        if ($resource instanceof ThesisProject) {
            return (int) $resource->user_id === (int) $user->id;
        }

        if ($resource instanceof BimbinganItem) {
            $resource->loadMissing('session.thesisProject');

            return (int) ($resource->session?->thesisProject?->user_id ?? 0) === (int) $user->id;
        }

        if (method_exists($resource, 'thesisProject')) {
            $resource->loadMissing('thesisProject');

            return (int) ($resource->thesisProject?->user_id ?? 0) === (int) $user->id;
        }

        return false;
    }
}

