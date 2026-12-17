'use client';

import type { ReactNode } from 'react';
import * as stylex from '@stylexjs/stylex';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Section } from '@astryxdesign/core/Section';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';

const styles = stylex.create({
  wrap: {
    maxWidth: 1240,
    marginInline: 'auto',
    width: '100%',
    paddingBlockStart: 96,
    paddingBlockEnd: 96,
  },
  rule: {
    width: 40,
    height: 1,
    backgroundColor: 'var(--color-accent)',
  },
  label: {
    color: 'var(--color-accent)',
  },
  title: {
    letterSpacing: '-0.03em',
  },
});

type Props = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
  dark?: boolean;
};

export default function SectionShell({ id, eyebrow, title, children, dark }: Props) {
  return (
    <Section
      id={id}
      variant={dark ? 'muted' : 'transparent'}
      padding={0}
      paddingInline={5}
    >
      <VStack xstyle={styles.wrap} gap={6}>
        <HStack gap={2} vAlign="center">
          <span {...stylex.props(styles.rule)} />
          <Text type="code" size="xsm" xstyle={styles.label}>{eyebrow}</Text>
        </HStack>
        <Heading level={2} type="display-2" weight="bold" textWrap="balance" xstyle={styles.title}>
          {title}
        </Heading>
        {children}
      </VStack>
    </Section>
  );
}
