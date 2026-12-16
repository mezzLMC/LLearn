import { AppShell, Burger, Menu, NavLink, ScrollArea, TextInput, UnstyledButton } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useState, type ElementType, type FormEvent, type ReactNode } from 'react';
import { EpitechLogo } from './EpitechLogo';
import classes from './EpitechShell.module.css';
import { UserAvatar } from './UserAvatar';

export interface ShellNavItem {
  label: string;
  href: string;
  active?: boolean;
  icon?: ReactNode;
  badge?: ReactNode;
  /** Plain anchor (full-page navigation), even when `linkComponent` is set. */
  external?: boolean;
}

export interface ShellNavSection {
  /** Section heading. An empty string renders the items without a heading. */
  label: string;
  items: ShellNavItem[];
  /** 'current': emphasized group for the app the user is in. 'muted': secondary cross-links. */
  variant?: 'current' | 'muted';
}

export interface ShellUser {
  displayName: string;
  email?: string;
  /** Profile picture URL, initials when absent. */
  avatarUrl?: string | null;
}

export interface ShellSearch {
  placeholder?: string;
  onSubmit: (q: string) => void;
}

export interface EpitechShellProps {
  nav: ShellNavSection[];
  user?: ShellUser | null;
  headerActions?: ReactNode;
  /** Menu items (e.g. `Menu.Item`) shown in the user dropdown. */
  userMenu?: ReactNode;
  search?: ShellSearch | false;
  linkComponent?: ElementType;
  children: ReactNode;
}

function ShellSearchInput({ placeholder, onSubmit }: ShellSearch) {
  const [value, setValue] = useState('');
  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit(value.trim());
  };
  return (
    <form className={classes.search} onSubmit={submit} role="search">
      <TextInput
        aria-label={placeholder ?? 'Rechercher'}
        placeholder={placeholder ?? 'Rechercher…'}
        value={value}
        onChange={(e) => setValue(e.currentTarget.value)}
        size="sm"
      />
    </form>
  );
}

/** Application shell matching my.epitech.eu: header 60px ({EPITECH}, search, user) + navbar 250px. */
export function EpitechShell({
  nav,
  user,
  headerActions,
  userMenu,
  search,
  linkComponent,
  children,
}: EpitechShellProps) {
  const [opened, { toggle, close }] = useDisclosure(false);
  const LogoLink: ElementType = linkComponent ?? 'a';

  const userBlock = user ? (
    <>
      <UserAvatar name={user.displayName} src={user.avatarUrl} size={32} />
      <span className={classes.userName}>{user.displayName}</span>
    </>
  ) : null;

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 250, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppShell.Header className={classes.header} withBorder={false}>
        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" aria-label="Menu de navigation" />
        <LogoLink
          {...(linkComponent ? { to: '/' } : {})}
          href="/"
          className={classes.logo}
          aria-label="Accueil"
        >
          <EpitechLogo height={22} />
        </LogoLink>
        {search ? <ShellSearchInput {...search} /> : <div className={classes.spacer} />}
        {search ? <div className={classes.spacer} /> : null}
        {headerActions}
        {user ? (
          userMenu ? (
            <Menu position="bottom-end" width={220}>
              <Menu.Target>
                <UnstyledButton className={classes.user} aria-label={`Compte de ${user.displayName}`}>
                  {userBlock}
                </UnstyledButton>
              </Menu.Target>
              <Menu.Dropdown>
                {user.email ? <Menu.Label>{user.email}</Menu.Label> : null}
                {userMenu}
              </Menu.Dropdown>
            </Menu>
          ) : (
            <div className={classes.user}>{userBlock}</div>
          )
        ) : null}
      </AppShell.Header>

      <AppShell.Navbar className={classes.navbar} withBorder={false}>
        <AppShell.Section grow component={ScrollArea}>
          {nav.map((section, index) => {
            const links = section.items.map((item) => {
              const routed = Boolean(linkComponent) && !item.external;
              const linkProps = routed
                ? { component: linkComponent as 'a', to: item.href, href: item.href }
                : { component: 'a' as const, href: item.href };
              return (
                <NavLink
                  key={item.href}
                  {...linkProps}
                  label={item.label}
                  active={item.active}
                  leftSection={item.icon}
                  rightSection={item.badge}
                  className={
                    section.variant === 'muted'
                      ? `${classes.navLink} ${classes.navLinkMuted}`
                      : classes.navLink
                  }
                  onClick={close}
                />
              );
            });
            return (
              <nav
                key={section.label || `section-${index}`}
                className={
                  section.variant === 'current'
                    ? `${classes.section} ${classes.sectionCurrent}`
                    : classes.section
                }
                aria-label={section.label || undefined}
              >
                {section.label ? <div className={classes.sectionLabel}>{section.label}</div> : null}
                {section.variant === 'current' ? <div className={classes.currentItems}>{links}</div> : links}
              </nav>
            );
          })}
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main className={classes.main}>{children}</AppShell.Main>
    </AppShell>
  );
}
