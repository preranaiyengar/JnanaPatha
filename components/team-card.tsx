import Image from 'next/image'
import { cn } from '@/lib/utils'
import type { TeamMember } from '@/lib/team'

export function TeamCard({ member, className }: { member: TeamMember; className?: string }) {
  return (
    <article className={cn('group', className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-secondary">
        <Image
          src={member.photo}
          alt={`Portrait of ${member.name}`}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className={cn(
            'object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]',
            member.photoPosition,
          )}
        />
      </div>
      <div className="mt-6 border-t border-border pt-5">
        <h3 className="font-serif text-2xl font-normal leading-snug text-foreground">{member.name}</h3>
        <p className="mt-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-primary">
          {member.role}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
      </div>
    </article>
  )
}
