import { Table, type TableProps } from '@mantine/core';
import classes from './EpitechTable.module.css';

export type EpitechTableProps = TableProps;

function EpitechTableRoot({ className, ...props }: EpitechTableProps) {
  return (
    <Table
      withTableBorder
      highlightOnHover
      verticalSpacing="sm"
      horizontalSpacing="md"
      className={className ? `${classes.table} ${className}` : classes.table}
      {...props}
    />
  );
}

/** Mantine `Table` preset styled like my's mantine-react-table (surface bg, thin borders, hover rows). */
export const EpitechTable = Object.assign(EpitechTableRoot, {
  Thead: Table.Thead,
  Tbody: Table.Tbody,
  Tfoot: Table.Tfoot,
  Tr: Table.Tr,
  Th: Table.Th,
  Td: Table.Td,
  Caption: Table.Caption,
  ScrollContainer: Table.ScrollContainer,
});
