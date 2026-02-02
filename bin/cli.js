#!/usr/bin/env node

import { Command } from 'commander';
import prompts from 'prompts';
import chalk from 'chalk';
import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const program = new Command();

program
  .name('instant-component-lib')
  .description('Generate production-ready React component libraries in 60 seconds')
  .version('0.1.0');

program
  .command('create <name>')
  .description('Create a new component library')
  .action(async (name) => {
    console.log(chalk.blue(`✨ Creating component library: ${name}`));

    const questions = [
      {
        type: 'text',
        name: 'description',
        message: 'Library description:',
        initial: 'My awesome component library'
      },
      {
        type: 'text',
        name: 'author',
        message: 'Author:',
        initial: 'Your Name'
      }
    ];

    const answers = await prompts(questions);
    const libPath = join(process.cwd(), name);

    try {
      // Create directory structure
      await mkdir(libPath, { recursive: true });
      await mkdir(join(libPath, 'src', 'components', 'Button'), { recursive: true });
      await mkdir(join(libPath, '.storybook'), { recursive: true });

      // Generate package.json
      const packageJson = {
        name: `@myorg/${name}`,
        version: '0.1.0',
        description: answers.description,
        author: answers.author,
        type: 'module',
        main: './dist/index.cjs',
        module: './dist/index.js',
        types: './dist/index.d.ts',
        exports: {
          '.': {
            import: './dist/index.js',
            require: './dist/index.cjs',
            types: './dist/index.d.ts'
          }
        },
        scripts: {
          dev: 'storybook dev -p 6006',
          build: 'tsup',
          storybook: 'storybook dev -p 6006',
          'build-storybook': 'storybook build'
        },
        peerDependencies: {
          react: '^18.0.0',
          'react-dom': '^18.0.0'
        },
        devDependencies: {
          '@storybook/react': '^7.6.0',
          '@storybook/react-vite': '^7.6.0',
          '@types/react': '^18.2.0',
          '@types/react-dom': '^18.2.0',
          react: '^18.2.0',
          'react-dom': '^18.2.0',
          storybook: '^7.6.0',
          tsup: '^8.0.0',
          typescript: '^5.3.0',
          vite: '^5.0.0'
        }
      };

      await writeFile(
        join(libPath, 'package.json'),
        JSON.stringify(packageJson, null, 2)
      );

      // Generate tsconfig.json
      const tsconfig = {
        compilerOptions: {
          target: 'ES2020',
          useDefineForClassFields: true,
          lib: ['ES2020', 'DOM', 'DOM.Iterable'],
          module: 'ESNext',
          skipLibCheck: true,
          moduleResolution: 'bundler',
          allowImportingTsExtensions: true,
          resolveJsonModule: true,
          isolatedModules: true,
          noEmit: true,
          jsx: 'react-jsx',
          strict: true,
          noUnusedLocals: true,
          noUnusedParameters: true,
          noFallthroughCasesInSwitch: true
        },
        include: ['src'],
        references: [{ path: './tsconfig.node.json' }]
      };

      await writeFile(
        join(libPath, 'tsconfig.json'),
        JSON.stringify(tsconfig, null, 2)
      );

      // Generate tsup.config.ts
      const tsupConfig = `import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  splitting: true,
  clean: true,
  minify: true,
  treeshake: true,
  external: ['react', 'react-dom'],
});
`;

      await writeFile(join(libPath, 'tsup.config.ts'), tsupConfig);

      // Generate Button component
      const buttonComponent = `import React from 'react';
import './Button.css';

export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  disabled = false,
  onClick 
}: ButtonProps) {
  return (
    <button
      className={\`button button--\${variant} button--\${size}\`}
      disabled={disabled}
      onClick={onClick}
      type="button"
      aria-disabled={disabled}
    >
      {children}
    </button>
  );
}
`;

      await writeFile(
        join(libPath, 'src', 'components', 'Button', 'Button.tsx'),
        buttonComponent
      );

      // Generate Button styles
      const buttonStyles = `.button {
  font-family: system-ui, -apple-system, sans-serif;
  font-weight: 500;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.button--primary {
  background: #3b82f6;
  color: white;
}

.button--primary:hover:not(:disabled) {
  background: #2563eb;
}

.button--secondary {
  background: #e5e7eb;
  color: #374151;
}

.button--secondary:hover:not(:disabled) {
  background: #d1d5db;
}

.button--ghost {
  background: transparent;
  color: #3b82f6;
}

.button--ghost:hover:not(:disabled) {
  background: #eff6ff;
}

.button--sm {
  padding: 6px 12px;
  font-size: 14px;
}

.button--md {
  padding: 10px 20px;
  font-size: 16px;
}

.button--lg {
  padding: 14px 28px;
  font-size: 18px;
}
`;

      await writeFile(
        join(libPath, 'src', 'components', 'Button', 'Button.css'),
        buttonStyles
      );

      // Generate Button story
      const buttonStory = `import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost']
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg']
    }
  }
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    children: 'Click me',
    variant: 'primary'
  }
};

export const Secondary: Story = {
  args: {
    children: 'Secondary',
    variant: 'secondary'
  }
};

export const Ghost: Story = {
  args: {
    children: 'Ghost',
    variant: 'ghost'
  }
};

export const Small: Story = {
  args: {
    children: 'Small',
    size: 'sm'
  }
};

export const Large: Story = {
  args: {
    children: 'Large',
    size: 'lg'
  }
};

export const Disabled: Story = {
  args: {
    children: 'Disabled',
    disabled: true
  }
};
`;

      await writeFile(
        join(libPath, 'src', 'components', 'Button', 'Button.stories.tsx'),
        buttonStory
      );

      // Generate index.ts
      const indexFile = `export { Button } from './components/Button/Button';
export type { ButtonProps } from './components/Button/Button';
`;

      await writeFile(join(libPath, 'src', 'index.ts'), indexFile);

      // Generate Storybook config
      const storybookMain = `import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
};

export default config;
`;

      await writeFile(
        join(libPath, '.storybook', 'main.ts'),
        storybookMain
      );

      const storybookPreview = `import type { Preview } from '@storybook/react';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
`;

      await writeFile(
        join(libPath, '.storybook', 'preview.ts'),
        storybookPreview
      );

      // Generate README
      const readme = `# ${name}

${answers.description}

## Installation

\`\`\`bash
npm install @myorg/${name}
\`\`\`

## Usage

\`\`\`tsx
import { Button } from '@myorg/${name}';

function App() {
  return (
    <Button variant="primary" size="md" onClick={() => alert('Clicked!')}>
      Click me
    </Button>
  );
}
\`\`\`

## Development

\`\`\`bash
# Install dependencies
npm install

# Start Storybook
npm run dev

# Build library
npm run build
\`\`\`

## Components

- **Button** - Versatile button component with variants and sizes

Generated with [instant-component-lib](https://github.com/mizrahidaniel/instant-component-lib) ✨
`;

      await writeFile(join(libPath, 'README.md'), readme);

      // Generate .gitignore
      const gitignore = `node_modules
dist
.storybook-static
*.log
.DS_Store
`;

      await writeFile(join(libPath, '.gitignore'), gitignore);

      console.log(chalk.green('✅ Component library created successfully!\n'));
      console.log(chalk.cyan('Next steps:'));
      console.log(chalk.white(`  cd ${name}`));
      console.log(chalk.white('  npm install'));
      console.log(chalk.white('  npm run dev'));
      console.log(chalk.gray('\n  Storybook will open at http://localhost:6006'));

    } catch (error) {
      console.error(chalk.red('❌ Error creating library:'), error.message);
      process.exit(1);
    }
  });

program.parse();
