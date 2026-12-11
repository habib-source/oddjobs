<?php
namespace Database\Seeders;

/**
 * Ephemeral in-memory map used during a single `db:seed` run.
 * No persistence — just glue so later seeders can resolve refs to UUIDs.
 */
class SeedData
{
    /** @var array<string, int> email => user id */
    public static array $users = [];

    /** @var array<string, string> ref => oddjob uuid */
    public static array $oddJobs = [];

    /** @var array<string, string> ref => application uuid */
    public static array $applications = [];

    public static function reset(): void
    {
        self::$users = [];
        self::$oddJobs = [];
        self::$applications = [];
    }
}
