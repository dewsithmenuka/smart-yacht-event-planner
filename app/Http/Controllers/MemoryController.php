<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use App\Models\Memory;
use App\Models\MemoryFile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class MemoryController extends Controller
{
    /**
     * GET /memories — gallery or timeline view of everything the user has uploaded.
     */
    public function index(Request $request)
    {
        $memories = auth()->user()->memories()
            ->with(['files', 'yacht'])
            ->orderByDesc('event_date')
            ->get();

        return Inertia::render('Memories/Index', [
            'memories' => $memories,
            'view' => $request->string('view', 'gallery')->toString(),
        ]);
    }

    /**
     * POST /memories — upload photos/videos/PDFs/documents into a new memory entry.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'caption' => ['nullable', 'string', 'max:2000'],
            'event_date' => ['nullable', 'date'],
            'booking_id' => [
                'nullable',
                Rule::exists('bookings', 'id')->where('user_id', auth()->id()),
            ],
            'yacht_id' => ['nullable', 'exists:yachts,id'],
            'files' => ['required', 'array', 'min:1'],
            'files.*' => ['file', 'max:51200', 'mimes:jpg,jpeg,png,webp,mp4,mov,pdf,doc,docx'],
        ]);

        $memory = auth()->user()->memories()->create($request->only(['title', 'caption', 'event_date', 'booking_id', 'yacht_id']));

        foreach ($request->file('files', []) as $file) {
            $path = $file->store('memories/' . $memory->id, 'public');

            MemoryFile::create([
                'memory_id' => $memory->id,
                'path' => $path,
                'original_name' => $file->getClientOriginalName(),
                'type' => MemoryFile::typeFromMime($file->getMimeType()),
                'size_bytes' => $file->getSize(),
            ]);
        }

        ActivityLog::record('memory.uploaded', $memory);

        return back()->with('success', 'Memory saved to your vault.');
    }

    /**
     * PATCH /memories/{memory} — edit the caption.
     */
    public function update(Request $request, Memory $memory)
    {
        abort_unless($memory->user_id === auth()->id(), 403);

        $request->validate(['caption' => ['nullable', 'string', 'max:2000']]);
        $memory->update(['caption' => $request->input('caption')]);

        return back()->with('success', 'Caption updated.');
    }

    /**
     * DELETE /memories/{memory}
     */
    public function destroy(Memory $memory)
    {
        abort_unless($memory->user_id === auth()->id(), 403);

        foreach ($memory->files as $file) {
            Storage::disk('public')->delete($file->path);
        }

        $memory->delete();

        return back()->with('success', 'Memory deleted.');
    }

    /**
     * DELETE /memories/files/{file} — remove a single file from a memory without deleting the whole entry.
     */
    public function destroyFile(MemoryFile $file)
    {
        abort_unless($file->memory->user_id === auth()->id(), 403);

        Storage::disk('public')->delete($file->path);
        $file->delete();

        return back()->with('success', 'File removed.');
    }
}
