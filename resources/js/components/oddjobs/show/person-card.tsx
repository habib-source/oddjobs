import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { initials } from '@/lib/format';
import type { Contact } from '@/types';

type Props = { title: string; subtitle: string; person: Contact };

function ContactLines({ person }: { person: Contact }) {
    if (!person.email && !person.phone) return null;

    return (
        <div className="mt-1 space-y-0.5 text-xs text-[#706f6c] dark:text-[#A1A09A]">
            {person.email && <div>{person.email}</div>}
            {person.phone && <div>{person.phone}</div>}
        </div>
    );
}

export function PersonCard({ title, subtitle, person }: Props) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">{title}</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-3">
                <Avatar className="h-9 w-9">
                    <AvatarFallback>{initials(person.name)}</AvatarFallback>
                </Avatar>
                <div>
                    <div className="text-sm font-medium">{person.name}</div>
                    <div className="text-xs text-[#706f6c] dark:text-[#A1A09A]">
                        {subtitle}
                    </div>
                    <ContactLines person={person} />
                </div>
            </CardContent>
        </Card>
    );
}
