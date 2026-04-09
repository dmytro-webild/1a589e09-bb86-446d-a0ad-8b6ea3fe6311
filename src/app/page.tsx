"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="large"
        background="aurora"
        cardStyle="inset"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Miller Associates"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars",
      }}
      title="Expert Legal Care for Your Future"
      description="Miller Associates provides trusted, personalized guidance in Wills, Estates, and Probate. Serving the UK with 17 years of dedication to protecting your legacy."
      buttons={[
        {
          text: "Book Consultation",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/senior-therapist-waiting-clients_482257-119220.jpg"
      imageAlt="Legal Consultation Office"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/pretty-attractive-young-mixed-race-model-with-large-afro-wearing-navy-jacket-her-naked-body-shorts_633478-1216.jpg",
          alt: "Client Portrait 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-wearing-pajamas-while-sitting-bed_273609-13213.jpg",
          alt: "Client Portrait 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-happy-middle-aged-business-leader_1262-4823.jpg",
          alt: "Client Portrait 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/employee-working-with-trendy-clothes_482257-78860.jpg",
          alt: "Client Portrait 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",
          alt: "Client Portrait 5",
        },
      ]}
      avatarText="Trusted by 5,000+ satisfied clients across the UK."
      marqueeItems={[
        {
          type: "text",
          text: "Wills",
        },
        {
          type: "text",
          text: "Estate Planning",
        },
        {
          type: "text",
          text: "Probate Administration",
        },
        {
          type: "text",
          text: "Trust Management",
        },
        {
          type: "text",
          text: "Legacy Protection",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="17 Years of Dedicated Legal Service"
      buttons={[
        {
          text: "Learn More",
          href: "#services",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Will Writing",
          description: "Ensure your wishes are clearly defined and legally binding.",
          imageSrc: "http://img.b2bpic.net/free-photo/photorealistic-law-environment_23-2151202468.jpg",
          buttonIcon: "FileText",
        },
        {
          title: "Estate Planning",
          description: "Strategic guidance to manage your assets efficiently and securely.",
          imageSrc: "http://img.b2bpic.net/free-photo/employee-holding-contract_1098-3749.jpg",
          buttonIcon: "Landmark",
        },
        {
          title: "Probate Support",
          description: "Compassionate administration during difficult times for your family.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-frame-with-contract-wooden-judge-gavel_23-2148230104.jpg",
          buttonIcon: "Scale",
        },
        {
          title: "Trust Management",
          description: "Protecting long-term interests for you and your beneficiaries.",
          imageSrc: "http://img.b2bpic.net/free-photo/serious-businessman-sitting-office-reading-business-reports-there-are-people-background_637285-218.jpg",
          buttonIcon: "ShieldCheck",
        },
      ]}
      title="Our Legal Expertise"
      description="Comprehensive support through life's most important transitions."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "John Smith",
          role: "Client",
          company: "UK Resident",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-attractive-young-mixed-race-model-with-large-afro-wearing-navy-jacket-her-naked-body-shorts_633478-1216.jpg",
        },
        {
          id: "2",
          name: "Sarah Jones",
          role: "Client",
          company: "UK Resident",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-wearing-pajamas-while-sitting-bed_273609-13213.jpg",
        },
        {
          id: "3",
          name: "Robert Brown",
          role: "Client",
          company: "UK Resident",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-happy-middle-aged-business-leader_1262-4823.jpg",
        },
        {
          id: "4",
          name: "Emma Wilson",
          role: "Client",
          company: "UK Resident",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/employee-working-with-trendy-clothes_482257-78860.jpg",
        },
        {
          id: "5",
          name: "David Taylor",
          role: "Client",
          company: "UK Resident",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "17+",
          label: "Years Served",
        },
        {
          value: "5000+",
          label: "Cases Settled",
        },
        {
          value: "98%",
          label: "Client Retention",
        },
      ]}
      title="Client Success Stories"
      description="See why families across the UK trust Miller Associates with their legacy."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      text="Need professional guidance regarding your will or estate? Contact us for a private consultation."
      buttons={[
        {
          text: "Contact Us Now",
          href: "mailto:info@millerassociates.co.uk",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Wills",
              href: "#",
            },
            {
              label: "Estates",
              href: "#",
            },
            {
              label: "Probate",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="Miller Associates"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
