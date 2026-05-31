export interface TenantViewModel {
  school: {
    key: string;
    name: string;
    slug: string;
    logoUrl: string;
    slogan: string;
    description: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
    fullAddress: string;
    paymentGatewayUrl: string;
    themeConfig: Record<string, any>;
  };
  identity: {
    vision: string;
    mission: string;
    motto: string;
    history: string;
    foundedYear: number;
    boardMessage: string;
    aboutTitle: string;
    aboutDescription: string;
  };
  heroMedia: Array<{
    key: string;
    headline: string;
    subheadline: string;
    mediaType: string;   // 'image' | 'video'
    mediaUrl: string;
    primaryButtonText: string;
    primaryButtonUrl: string;
    secondaryButtonText: string;
    secondaryButtonUrl: string;
    isActive: boolean;
    displayOrder: number;
  }>;
  broadcast: Array<{
    key: string;
    title: string;
    message: string;
    priority: number;
    isActive: boolean;
    expiresAt: string;
  }>;
  faculty: Array<{
    key: string;
    name: string;
    designation: string;
    qualification: string;
    experienceYears: number;
    imageUrl: string;
    isActive: boolean;
    displayOrder: number;
  }>;
  leadership: Array<{
    key: string;
    name: string;
    role: string;   // 'principal' | 'chairman'
    designation: string;
    message: string;
    imageUrl: string;
    signatureUrl: string;
    isActive: boolean;
    displayOrder: number;
  }>;
  stats: Array<{
    key: string;
    label: string;
    value: string;
    icon: string;
    displayOrder: number;
  }>;
  achievements: Array<{
    key: string;
    title: string;
    description: string;
    category: string;
    year: number;
    awardLevel: string;
    imageUrl: string;
    isFeatured: boolean;
    isActive: boolean;
    displayOrder: number;
  }>;
  testimonials: Array<{
    key: string;
    rating: number;
    message: string;
    authorName: string;
    designation: string;
    photoUrl: string;
    isActive: boolean;
    displayOrder: number;
  }>;
  events: Array<{
    key: string;
    title: string;
    description: string;
    category: string;
    location: string;
    eventDate: string;
    imageUrl: string;
    isFeatured: boolean;
  }>;
  gallery: Array<{
    key: string;
    url: string;
    imageUrl: string;
    caption: string;
    category: string;
    mediaType: string;
    isFeatured: boolean;
    isActive: boolean;
    displayOrder: number;
  }>;
  infrastructure: Array<{
    key: string;
    title: string;
    description: string;
    tag: string;
    imageUrl: string;
    icon: string;
    displayOrder: number;
  }>;
  academicResult: {
    key: string;
    year: number;
    passPercentage: number;
    tenthPassPercentage: number;
    plusTwoPassPercentage: number;
    legacyQuote: string;
  } | null;
  contactDetails: Array<{
    phone: string;
    email: string;
    address: string;
    mapUrl: string;
    facebook: string;
    instagram: string;
    youtube: string;
    officeHours: string;
  }>;
  whyChooseUs: Array<{
    id: string;
    title: string;
    description: string;
    icon: string;
  }>;
}
