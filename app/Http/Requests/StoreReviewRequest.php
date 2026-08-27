<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreReviewRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            // Review ownership: if a booking_id is supplied it must actually
            // belong to the authenticated user AND reference the yacht being
            // reviewed — otherwise a request could attach someone else's
            // booking (or an unrelated yacht's booking) to this review.
            'booking_id' => [
                'nullable',
                Rule::exists('bookings', 'id')->where(function ($query) {
                    $query->where('user_id', $this->user()->id)
                        ->where('yacht_id', $this->route('yacht')->id);
                }),
            ],
            'rating' => ['required', 'integer', 'between:1,5'],
            'comment' => ['nullable', 'string', 'max:2000'],
        ];
    }

    public function messages(): array
    {
        return [
            'booking_id.exists' => 'That booking does not belong to you or this yacht.',
        ];
    }
}
