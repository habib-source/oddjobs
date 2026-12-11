<?php
namespace Database\Seeders\Concerns;

trait ReadsCsv
{
    /**
     * Read a CSV file from database/seeders/data/ and return an array of
     * associative rows. Empty strings are preserved as empty strings —
     * callers convert to null where appropriate.
     */
    protected function readCsv(string $filename): array
    {
        $path = database_path("seeders/data/{$filename}");

        if (! is_file($path)) {
            throw new \RuntimeException("Seed CSV not found: {$path}");
        }

        $handle = fopen($path, 'r');
        $headers = fgetcsv($handle);

        if ($headers === false) {
            fclose($handle);
            return [];
        }

        $rows = [];
        while (($row = fgetcsv($handle)) !== false) {
            // Skip blank lines
            if ($row === [null] || count($row) !== count($headers)) {
                continue;
            }
            $rows[] = array_combine($headers, $row);
        }

        fclose($handle);

        return $rows;
    }

    /**
     * Convert an empty CSV cell to null, otherwise parse as Carbon.
     */
    protected function csvDate(?string $value): ?\Illuminate\Support\Carbon
    {
        $value = trim((string) $value);
        return $value === '' ? null : \Illuminate\Support\Carbon::parse($value);
    }
}
