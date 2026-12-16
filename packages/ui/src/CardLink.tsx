import type { CSSProperties, ElementType, ReactNode } from 'react';
import { pillarFill, pillarText, type Pillar } from './pillar';
import classes from './CardLink.module.css';

export interface CardLinkProps {
  title: ReactNode;
  description?: ReactNode;
  href: string;
  /** Router link component (e.g. react-router `Link`). Receives both `to` and `href`. */
  linkComponent?: ElementType;
  pillar?: Pillar;
  icon?: ReactNode;
  meta?: ReactNode;
}

/** Surface card with thin border and `→` arrow. The border takes the pillar accent on hover. */
export function CardLink({
  title,
  description,
  href,
  linkComponent,
  pillar = 'blue',
  icon,
  meta,
}: CardLinkProps) {
  const Component: ElementType = linkComponent ?? 'a';
  const style = {
    '--card-accent': pillarFill(pillar),
    '--card-accent-text': pillarText(pillar),
  } as CSSProperties;
  const linkProps = linkComponent ? { to: href, href } : { href };
  return (
    <Component className={classes.root} style={style} {...linkProps}>
      {icon ? <span className={classes.icon}>{icon}</span> : null}
      <div className={classes.body}>
        <div className={classes.title}>{title}</div>
        {description ? <div className={classes.description}>{description}</div> : null}
        {meta ? <div className={classes.meta}>{meta}</div> : null}
      </div>
      <span className={classes.arrow} aria-hidden>
        →
      </span>
    </Component>
  );
}
