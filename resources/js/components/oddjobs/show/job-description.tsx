import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function JobDescription({ description }: { description: string }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">The job</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm leading-7 whitespace-pre-line text-[#1b1b18] dark:text-[#EDEDEC]">
                    {description}
                </p>
            </CardContent>
        </Card>
    );
}
