import { Button, Slide } from '../src/components';

const variantLabel: Record<string, string> = {
  primary: 'Primary',
  secondary: 'Secondary',
  outline: 'Outline',
  ghost: 'Ghost',
};

const sizeLabel: Record<string, string> = {
  sm: 'Small',
  md: 'Medium',
  lg: 'Large',
};

const fullSlides = [
  { id: '1', content: 'Slide Full 1' },
  { id: '2', content: 'Slide Full 2' },
  { id: '3', content: 'Slide Full 3' },
];

const mobileSlides = [
  { id: '1', content: 'Card Mobile 1' },
  { id: '2', content: 'Card Mobile 2' },
  { id: '3', content: 'Card Mobile 3' },
];

export function App() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Inter, sans-serif' }}>
      <h1>Design System - Componentes</h1>

      <section>
        <h2>Button</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <div key={size}>
              <h3>{sizeLabel[size]}</h3>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                {(['primary', 'secondary', 'outline', 'ghost'] as const).map(
                  (variant) => (
                    <Button key={variant} variant={variant} size={size}>
                      {variantLabel[variant]}
                    </Button>
                  ),
                )}
                <Button variant="primary" size={size} disabled>
                  Disabled
                </Button>
                <Button variant="primary" size={size} fullWidth={false}>
                  Full Width
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: '3rem' }}>
        <h2>Slide - Full</h2>
        <Slide variant="full" slides={fullSlides} />
      </section>

      <section style={{ marginTop: '3rem' }}>
        <h2>Slide - Mobile</h2>
        <Slide variant="mobile" slides={mobileSlides} />
      </section>
    </div>
  );
}
