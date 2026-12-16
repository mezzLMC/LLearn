import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Group,
  Menu,
  SimpleGrid,
  Stack,
  Text,
  Title,
  useComputedColorScheme,
  useMantineColorScheme,
} from '@mantine/core';
import {
  CardLink,
  EpitechShell,
  EpitechTable,
  KpiStat,
  MonoLabel,
  PillarBadge,
  PixelBlocks,
  SectionTitle,
  SegmentedProgress,
  type ShellNavSection,
  UserAvatar,
} from '../src';

const nav: ShellNavSection[] = [
  { label: '', items: [{ label: '← Retour au portail', href: '#portal' }] },
  {
    label: 'Demo',
    variant: 'current',
    items: [
      { label: 'Tableau de bord', href: '#dashboard', active: true },
      {
        label: 'Éléments',
        href: '#items',
        badge: (
          <Badge size="xs" color="orange">
            3
          </Badge>
        ),
      },
    ],
  },
  {
    label: 'Autres modules',
    variant: 'muted',
    items: [
      { label: 'Planning', href: '#planning' },
      { label: 'Inventaire', href: '#inventaire' },
    ],
  },
  {
    label: 'Administration',
    items: [
      { label: 'Utilisateurs', href: '#users' },
      { label: 'Rôles', href: '#roles' },
    ],
  },
];

const rows = [
  { name: 'demo', category: 'Outils', version: '0.1.0', status: 'running' },
  { name: 'planning', category: 'Pédagogie', version: '1.4.2', status: 'failed' },
  { name: 'inventaire', category: 'Campus', version: '0.3.0', status: 'stopped' },
];

const STATUS_COLOR: Record<string, string> = { running: 'green', failed: 'red', stopped: 'gray' };

function SchemeToggle() {
  const { setColorScheme } = useMantineColorScheme();
  const scheme = useComputedColorScheme('dark');
  return (
    <Button
      variant="default"
      size="xs"
      data-testid="scheme-toggle"
      onClick={() => setColorScheme(scheme === 'dark' ? 'light' : 'dark')}
    >
      {scheme === 'dark' ? 'Mode clair' : 'Mode sombre'}
    </Button>
  );
}

export function App() {
  return (
    <EpitechShell
      nav={nav}
      user={{ displayName: 'Noah Gautier', email: 'noah@epitech.eu' }}
      userMenu={
        <>
          <Menu.Item>Profil</Menu.Item>
          <Menu.Item color="red">Se déconnecter</Menu.Item>
        </>
      }
      search={{ placeholder: 'Rechercher un outil…', onSubmit: () => undefined }}
      headerActions={
        <Group gap="xs">
          <SchemeToggle />
          <ActionIcon variant="subtle" aria-label="Notifications">
            🔔
          </ActionIcon>
        </Group>
      }
    >
      <Stack gap="xl" maw={1200}>
        <Group justify="space-between" align="flex-end">
          <div>
            <MonoLabel pillar="tech">Bienvenue</MonoLabel>
            <Title order={1}>Tableau de bord</Title>
            <Text c="dimmed">&lt;TECH TOGETHER TOMORROW&gt;</Text>
          </div>
          <PixelBlocks />
        </Group>

        <section>
          <SectionTitle
            pillar="together"
            rightSection={
              <Button size="xs" variant="subtle">
                Tout voir
              </Button>
            }
          >
            Actions prioritaires
          </SectionTitle>
          <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }}>
            <Card>
              <KpiStat
                value="12"
                label="Intervenants manquants"
                description="Sur les 30 prochains jours"
                pillar="together"
              />
            </Card>
            <Card>
              <KpiStat value="4" label="Modules actifs" description="Serveur dev" pillar="tech" />
            </Card>
            <Card>
              <KpiStat value="87" label="Utilisateurs" description="+5 cette semaine" pillar="blue" />
            </Card>
            <Card>
              <KpiStat value="2" label="Échecs" description="Rollback automatique" pillar="tomorrow" />
            </Card>
          </SimpleGrid>
        </section>

        <section>
          <SectionTitle pillar="tech">Santé des modules</SectionTitle>
          <Card>
            <SegmentedProgress
              segments={[
                { value: 7, color: 'green', label: 'En ligne' },
                { value: 3, color: 'blue', label: 'Brouillon' },
                { value: 2, color: 'red', label: 'En échec' },
              ]}
            />
          </Card>
        </section>

        <section>
          <SectionTitle pillar="tomorrow">Applications</SectionTitle>
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
            <CardLink
              title="Demo"
              description="Module de démonstration généré par new-app"
              href="#demo"
              pillar="tech"
              meta={<PillarBadge pillar="tech" />}
            />
            <CardLink
              title="Planning"
              description="Créneaux et intervenants"
              href="#planning"
              pillar="together"
              meta={<PillarBadge pillar="together" />}
            />
            <CardLink
              title="Inventaire"
              description="Matériel du campus"
              href="#inventaire"
              pillar="tomorrow"
              meta={<PillarBadge pillar="tomorrow" />}
            />
          </SimpleGrid>
        </section>

        <section>
          <SectionTitle>Composants</SectionTitle>
          <Stack>
            <Group>
              <Button>Filled</Button>
              <Button variant="light">Light</Button>
              <Button variant="subtle">Subtle</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="default">Default</Button>
              <Button color="orange">Together</Button>
            </Group>
            <Group>
              <PillarBadge pillar="tech" />
              <PillarBadge pillar="together" />
              <PillarBadge pillar="tomorrow" />
              <PillarBadge pillar="blue" />
              <Badge color="green" variant="light">
                running
              </Badge>
              <Badge color="red" variant="light">
                failed
              </Badge>
              <Badge color="gray" variant="light">
                stopped
              </Badge>
            </Group>
            <Group>
              <MonoLabel pillar="blue">Label bleu</MonoLabel>
              <MonoLabel pillar="tech">Label tech</MonoLabel>
              <MonoLabel pillar="together">Label together</MonoLabel>
              <MonoLabel pillar="tomorrow">Label tomorrow</MonoLabel>
            </Group>
            <Group>
              <UserAvatar name="Noah Gautier" size="sm" />
              <UserAvatar name="Jeanne Dupont" />
              <UserAvatar name="Alex Martin" size="lg" />
            </Group>
          </Stack>
        </section>

        <section>
          <SectionTitle pillar="blue">Modules déployés</SectionTitle>
          <EpitechTable>
            <EpitechTable.Thead>
              <EpitechTable.Tr>
                <EpitechTable.Th>Module</EpitechTable.Th>
                <EpitechTable.Th>Catégorie</EpitechTable.Th>
                <EpitechTable.Th>Version</EpitechTable.Th>
                <EpitechTable.Th>Statut</EpitechTable.Th>
              </EpitechTable.Tr>
            </EpitechTable.Thead>
            <EpitechTable.Tbody>
              {rows.map((r) => (
                <EpitechTable.Tr key={r.name}>
                  <EpitechTable.Td>{r.name}</EpitechTable.Td>
                  <EpitechTable.Td>{r.category}</EpitechTable.Td>
                  <EpitechTable.Td ff="monospace">{r.version}</EpitechTable.Td>
                  <EpitechTable.Td>
                    <Badge variant="light" color={STATUS_COLOR[r.status]}>
                      {r.status}
                    </Badge>
                  </EpitechTable.Td>
                </EpitechTable.Tr>
              ))}
            </EpitechTable.Tbody>
          </EpitechTable>
        </section>
      </Stack>
    </EpitechShell>
  );
}
