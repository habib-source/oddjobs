const steps = [
    {
        n: '01',
        title: 'Post the weird thing',
        body: 'Describe the problem that needs doing. Be specific. “Something is wrong” is not a job listing.',
    },
    {
        n: '02',
        title: 'Get matched',
        body: 'Our algorithm — Gin-san with a newspaper — assigns the laziest available freelancer. Usually him.',
    },
    {
        n: '03',
        title: 'Pay up (eventually)',
        body: 'Cash, snacks, or a heartfelt thank-you. We accept all three. Mostly the third one.',
    },
];

export function HowItWorks() {
    return (
        <section className="mx-auto w-full max-w-6xl px-6 py-16">
            <h2 className="text-2xl font-semibold tracking-tight">
                How the Yorozuya does business
            </h2>
            <p className="mt-1 text-sm text-[#706f6c] dark:text-[#A1A09A]">
                Three steps. Zero professionalism.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {steps.map((step) => (
                    <div
                        key={step.n}
                        className="rounded-lg border border-[#19140035] p-6 dark:border-[#3E3E3A]"
                    >
                        <span className="text-xs font-semibold tracking-widest text-[#f53003] dark:text-[#FF4433]">
                            {step.n}
                        </span>
                        <h3 className="mt-3 text-base font-semibold">
                            {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-[#706f6c] dark:text-[#A1A09A]">
                            {step.body}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
