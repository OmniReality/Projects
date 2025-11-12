export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["Person", "HealthAndBeautyBusiness"],
    "name": "Your Name",
    "jobTitle": "Massage Therapist & Biohacking Consultant",
    "description": "Bridging ancient bodywork wisdom with cutting-edge biohacking and AI integration for optimal human performance",
    "url": "https://yourwebsite.com",
    "sameAs": [
      "https://instagram.com/yourhandle",
      "https://linkedin.com/in/yourprofile"
    ],
    "knowsAbout": [
      "Therapeutic Massage",
      "Biohacking",
      "AI Integration",
      "Wellness Optimization",
      "Psytrance Culture",
      "Digital Nomadism"
    ],
    "offers": {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Integrative Bodywork & Biohacking Consultation",
        "description": "Personalized sessions combining therapeutic massage with biohacking protocols"
      }
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
