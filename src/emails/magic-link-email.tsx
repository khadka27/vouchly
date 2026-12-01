import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface MagicLinkEmailProps {
  url: string;
}

export function MagicLinkEmail({ url }: MagicLinkEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Sign in to your Vouchly workspace</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Sign in to Vouchly</Heading>
          <Text style={text}>
            Click the button below to securely sign in to your Vouchly account. This link expires
            in 24 hours.
          </Text>
          <Section style={buttonContainer}>
            <Button style={button} href={url}>
              Sign in to Vouchly
            </Button>
          </Section>
          <Text style={muted}>
            If you didn&apos;t request this email, you can safely ignore it.
          </Text>
          <Hr style={hr} />
          <Text style={footer}>Vouchly &bull; Real reviews. Real customers. One beautiful wall.</Text>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#FAFAFA",
  fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  padding: "32px 16px",
};

const container = {
  backgroundColor: "#FFFFFF",
  border: "1px solid #E5E7EB",
  borderRadius: "16px",
  margin: "0 auto",
  maxWidth: "480px",
  padding: "32px",
};

const h1 = {
  color: "#0F172A",
  fontSize: "22px",
  fontWeight: "700",
  margin: "0 0 12px",
};

const text = {
  color: "#334155",
  fontSize: "15px",
  lineHeight: "24px",
  margin: "0 0 24px",
};

const buttonContainer = {
  margin: "0 0 24px",
};

const button = {
  backgroundColor: "#4F46E5",
  borderRadius: "12px",
  color: "#FFFFFF",
  display: "inline-block",
  fontSize: "14px",
  fontWeight: "600",
  padding: "12px 24px",
  textDecoration: "none",
};

const muted = {
  color: "#64748B",
  fontSize: "13px",
  lineHeight: "20px",
  margin: "0",
};

const hr = {
  borderColor: "#E5E7EB",
  margin: "24px 0 16px",
};

const footer = {
  color: "#64748B",
  fontSize: "12px",
  margin: "0",
};
