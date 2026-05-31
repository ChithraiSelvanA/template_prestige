import { TenantViewModel } from '../viewmodels/tenant.viewmodel';

export const mockTenantData: TenantViewModel = {
  school: {
    key: "prestige_academy",
    name: "St. Thomas Prestige Academy",
    slug: "prestige-academy",
    logoUrl: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&q=80&w=200&h=200",
    slogan: "Nurturing Leaders, Inspiring Excellence, Preserving Legacy",
    description: "St. Thomas Prestige Academy is one of Tamil Nadu's most distinguished co-educational institutions. Combining rigorous academic standards of the CBSE board with an unwavering focus on moral integrity, leadership, and cultural heritage, we prepare students to be global citizens of tomorrow.",
    email: "admissions@stthomasprestige.edu.in",
    phone: "044-24567890",
    address: "12, Grand Southern Trunk Road, Guindy, Chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    country: "India",
    postalCode: "600032",
    fullAddress: "12, Grand Southern Trunk Road, Guindy, Chennai, Tamil Nadu, 600032, India",
    paymentGatewayUrl: "https://razorpay.com/payment-link-mock",
    themeConfig: {
      affiliationNumber: "1931829",
      schoolCode: "55124",
      schoolStatus: "Senior Secondary",
      affiliationStatus: "Provisional (Extended to 2029)",
      campusArea: "4.5 Acres",
      classroomCount: "48",
      smcMembers: "Dr. K. Raghavan (Chairman), Mrs. S. Mythili (Member Secretary), Prof. M. Chandrasekaran (Educationist), Mrs. Rathi Devi (Parent Representative), Mr. Victor Samuel (Teacher Representative)"
    }
  },
  identity: {
    vision: "To render top-tier holistic education enabling character refinement, intellectual depth, and leadership capability to navigate and lead in a rapidly changing world.",
    mission: "To foster a nurturing, achievement-centered ecosystem where modern inquiry-based sciences merge flawlessly with classical Indian moral values, building persistent excellence.",
    motto: "Virtus et Excellentia (Virtue & Excellence)",
    history: "Founded in 1987 under the St. Thomas Educational and Charitable Trust, the school originated with just 120 students in a small building in Guindy. Guided by eminent educationists and visionaries of South India, it expanded steadily into a premier Senior Secondary campus. Over nearly four decades, it has shaped thousands of doctors, engineers, civil servants, and global entrepreneurs while consistently maintaining 100% board pass rates.",
    foundedYear: 1987,
    boardMessage: "Welcome to St. Thomas Prestige Academy. We believe that true education does not merely accumulate facts but cultivates the intellect, strengthens resolution, and refines the character. For 35+ years, we have served the student community in Tamil Nadu with devotion, striving to provide a pristine educational environment where students realize their highest capacities.",
    aboutTitle: "A Legacy of Intellectual & Character Leadership",
    aboutDescription: "With a sprawling, tree-lined 4.5-acre campus in the heart of Chennai, St. Thomas Prestige Academy provides a serene sanctuary for mental, emotional, and physical growth. Affiliated with the CBSE, New Delhi, we combine a robust scientific curriculum with world-class labs, outstanding sporting infrastructure, and a heavy roster of co-curricular opportunities."
  },
  heroMedia: [
    {
      key: "slide_1",
      headline: "The Cradle of Excellence and Integrity",
      subheadline: "Empowering young minds with world-class CBSE education rooted in timeless South Indian culture and discipline.",
      mediaType: "image",
      mediaUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1600",
      primaryButtonText: "Admission Enquiry 2026-27",
      primaryButtonUrl: "/admission",
      secondaryButtonText: "Explore Campus Life",
      secondaryButtonUrl: "/infrastructure",
      isActive: true,
      displayOrder: 1
    },
    {
      key: "slide_2",
      headline: "State-of-the-Art Academic Infrastructure",
      subheadline: "Smart classrooms, advanced science and robotics laboratories, and a rich digital library to inspire future innovators.",
      mediaType: "image",
      mediaUrl: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1600",
      primaryButtonText: "Explore Curriculum",
      primaryButtonUrl: "/academics",
      secondaryButtonText: "Virtual Tour",
      secondaryButtonUrl: "/gallery",
      isActive: true,
      displayOrder: 2
    }
  ],
  broadcast: [
    {
      key: "bc_1",
      title: "Admissions Open",
      message: "Admissions are officially open for Class XI (Science & Commerce streams) for the academic year 2026-2027. Limited seats available.",
      priority: 1,
      isActive: true,
      expiresAt: "2026-12-31"
    },
    {
      key: "bc_2",
      title: "CBSE Centum Results",
      message: "St. Thomas Prestige Academy celebrates outstanding 100% board pass results in both Class X and Session XII with 42 Centum scorers!",
      priority: 2,
      isActive: true,
      expiresAt: "2026-10-31"
    }
  ],
  faculty: [
    {
      key: "fac_1",
      name: "Mrs. Shanthi Ramakrishnan",
      designation: "Senior PGT - Physics & HOD Sciences",
      qualification: "M.Sc., M.Phil., B.Ed.",
      experienceYears: 24,
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400",
      isActive: true,
      displayOrder: 1
    },
    {
      key: "fac_2",
      name: "Mr. S. Muthubalaji",
      designation: "Senior PGT - Mathematics",
      qualification: "M.Sc., B.Ed., NET Qualified",
      experienceYears: 18,
      imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400",
      isActive: true,
      displayOrder: 2
    },
    {
      key: "fac_3",
      name: "Mrs. Caroline George",
      designation: "PGT - English Literature",
      qualification: "M.A. (English), M.Ed.",
      experienceYears: 15,
      imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400",
      isActive: true,
      displayOrder: 3
    },
    {
      key: "fac_4",
      name: "Dr. Ramesh Krishnan",
      designation: "PGT - Computer Science & Robotics",
      qualification: "Ph.D. in Computer Science, MCA",
      experienceYears: 12,
      imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400",
      isActive: true,
      displayOrder: 4
    }
  ],
  leadership: [
    {
      key: "lead_1",
      name: "Dr. K. Raghavan",
      role: "chairman",
      designation: "Chairman, St. Thomas Educational Trust",
      message: "Our mandate at St. Thomas Prestige Academy is clear: we seek to build a lineage of highly competent, compassionate, and cultured leaders. We achieve this not through simple testing regimes, but by sparking genuine intellectual wonderment and embedding deep moral standards based on South India's historic educational heritage. I invite all families to join us in this sublime undertaking.",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400",
      signatureUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150",
      isActive: true,
      displayOrder: 1
    },
    {
      key: "lead_2",
      name: "Mrs. S. Mythili",
      role: "principal",
      designation: "Principal, St. Thomas Prestige Academy",
      message: "It is an honor to lead a campus where every corner echoes with achievement, academic rigor, and creative zeal. Every child is a unique promise, and our incredibly experienced faculty works untiringly to nurture that promise. Through rigorous CBSE standards, vibrant hands-on labs, and an enriching slate of sports and arts, we make sure that our graduates set foot in the outer world as robust decision-makers.",
      imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400",
      signatureUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150",
      isActive: true,
      displayOrder: 2
    }
  ],
  stats: [
    {
      key: "stat_1",
      label: "Years of Educational Glory",
      value: "39+",
      icon: "Award",
      displayOrder: 1
    },
    {
      key: "stat_2",
      label: "Enrolled Active Students",
      value: "2,400+",
      icon: "Users",
      displayOrder: 2
    },
    {
      key: "stat_3",
      label: "Distinguished Mentors",
      value: "150+",
      icon: "CheckSquare",
      displayOrder: 3
    },
    {
      key: "stat_4",
      label: "Board Exam Pass Rate",
      value: "100%",
      icon: "GraduationCap",
      displayOrder: 4
    }
  ],
  achievements: [
    {
      key: "ach_1",
      title: "National CBSE Science Exhibition Gold Medal",
      description: "Our high-school student innovation project 'Smart Agri-irrigation alert' won the First Place gold medal out of 400 competing schools across India.",
      category: "Academic",
      year: 2025,
      awardLevel: "National Level",
      imageUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600",
      isFeatured: true,
      isActive: true,
      displayOrder: 1
    },
    {
      key: "ach_2",
      title: "State Level Under-19 Football Champions",
      description: "Prestige Academy defeated Chennai Strikers 3-1 in an energetic final, clinching the Tamil Nadu School Games Football Shield.",
      category: "Sports",
      year: 2025,
      awardLevel: "State Level",
      imageUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600",
      isFeatured: true,
      isActive: true,
      displayOrder: 2
    },
    {
      key: "ach_3",
      title: "Centum Performers in Board Exams",
      description: "A total of 42 students secured absolute centum scores (100/100) in Mathematics, Physics, and Computer Science in the CBSE examinations.",
      category: "Academic",
      year: 2025,
      awardLevel: "Board Merit",
      imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600",
      isFeatured: true,
      isActive: true,
      displayOrder: 3
    }
  ],
  testimonials: [
    {
      key: "test_1",
      rating: 5,
      message: "Sending both my children to St. Thomas Prestige Academy was the best parental decision we ever took. The perfect balance between absolute discipline and empathetic student support is quite rare. Their focus on values paired with top-tier CBSE academic standards is remarkable.",
      authorName: "Mr. Rajasekar Swaminathan",
      designation: "Vice President, Cognizant Chennai (Parent of Class X & XII students)",
      photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200",
      isActive: true,
      displayOrder: 1
    },
    {
      key: "test_2",
      rating: 5,
      message: "The robotics lab, the language cells, and the physical training programs are second to none. My daughter has grown into a highly confident public speaker and national science gold medalist. The faculty members are outstandingly dedicated, almost acting like second parents.",
      authorName: "Dr. Anupama Venugopal",
      designation: "Senior Pediatric Consultant, Apollos Hospitals (Parent of Class IX student)",
      photoUrl: "https://images.unsplash.com/photo-1594744803329-e58b31de215f?q=80&w=200",
      isActive: true,
      displayOrder: 2
    }
  ],
  events: [
    {
      key: "ev_1",
      title: "Inter-School Cultural Conclave: 'Tarang 2026'",
      description: "A grand three-day cultural extravaganza celebrating classical Carnatic music, creative arts, and English debate with 35 participating schools.",
      category: "Culture",
      location: "School Centenary Auditorium, GST Road, Guindy",
      eventDate: "2026-06-15",
      imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=85&w=600",
      isFeatured: true
    },
    {
      key: "ev_2",
      title: "Prestige Annual Athletics & Track Meet 2026",
      description: "Highlighting our students' athletic excellence in hurdles, track events, and archery. Chief Guest: Shri. Ramesh Kumar, IPS, DIG.",
      category: "Sports",
      location: "Prestige Sports Stadium Center",
      eventDate: "2026-07-02",
      imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=85&w=600",
      isFeatured: true
    }
  ],
  gallery: [
    {
      key: "gal_1",
      url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=600",
      imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=600",
      caption: "Sprawling tree-lined main academic building and administrative block",
      category: "Campus",
      mediaType: "image",
      isFeatured: true,
      isActive: true,
      displayOrder: 1
    },
    {
      key: "gal_2",
      url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600",
      imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600",
      caption: "High school scholars practicing inside our well-equipped Physics Lab",
      category: "Academics",
      mediaType: "image",
      isFeatured: true,
      isActive: true,
      displayOrder: 2
    },
    {
      key: "gal_3",
      url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=600",
      imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=600",
      caption: "Annual day group dance expressing the classical cultural legacy of Tamil Nadu",
      category: "Culture",
      mediaType: "image",
      isFeatured: true,
      isActive: true,
      displayOrder: 3
    },
    {
      key: "gal_4",
      url: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600",
      imageUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600",
      caption: "Our junior school team celebrating after the zonal basketball matches",
      category: "Sports",
      mediaType: "image",
      isFeatured: true,
      isActive: true,
      displayOrder: 4
    }
  ],
  infrastructure: [
    {
      key: "infra_1",
      title: "State-of-the-Art Science Laboratories",
      description: "Spacious individual laboratories for Physics, Chemistry, and Biology curated with safety gears and advanced diagnostic instruments exceeding secondary board specifications.",
      tag: "Sciences",
      imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9d39d66e8?q=80&w=600",
      icon: "FlaskConical",
      displayOrder: 1
    },
    {
      key: "infra_2",
      title: "Centenary Digital Library & Reading Room",
      description: "Offering over 15,000 physical volumes, reference encyclopedias, leading international science journals, and a modern reading room with 15 digital learning stations.",
      tag: "Library",
      imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=600",
      icon: "BookOpen",
      displayOrder: 2
    },
    {
      key: "infra_3",
      title: "Turing Robotics & computer lab",
      description: "Equipped with high-end PCs, Arduino, and Lego Mindstorms kits where students gain active exposure to drone sciences, coding logic, and automation architectures.",
      tag: "Technology",
      imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=600",
      icon: "Cpu",
      displayOrder: 3
    },
    {
      key: "infra_4",
      title: "Sprawling Athletics Field & Basketball Courts",
      description: "An expansive sports complex featuring professional-quality volleyball, standard clay courts, indoor badminton nets, table tennis arenas, and trained athletic coaching staff.",
      tag: "Sports",
      imageUrl: "https://images.unsplash.com/photo-1547347298-4074fc308ac1?q=80&w=600",
      icon: "Dribbble",
      displayOrder: 4
    }
  ],
  academicResult: {
    key: "result_curr",
    year: 2025,
    passPercentage: 100,
    tenthPassPercentage: 100,
    plusTwoPassPercentage: 100,
    legacyQuote: "Success is a habit, excellence is an persistent standard at Prestige. Year after year, 100% of our high-school scholars step forward with outstanding scores, making their families and school immensely proud."
  },
  contactDetails: [
    {
      phone: "044-24567890",
      email: "admissions@stthomasprestige.edu.in",
      address: "12, Grand Southern Trunk Road, Guindy, Chennai, Tamil Nadu, 600032",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.262524458326!2d80.2078653!3d12.9902641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267104bda9f83%3A0xe7a505b8219460ef!2sGuindy%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1716943825916!5m2!1sen!2sin",
      facebook: "https://facebook.com/STThomasPrestigeSchool",
      instagram: "https://instagram.com/STThomasPrestige",
      youtube: "https://youtube.com/STThomasPrestigeChennai",
      officeHours: "Monday - Saturday: 8:30 AM - 4:00 PM (Closed on Sundays and Public Holidays)"
    }
  ],
  whyChooseUs: [
    {
      id: "w_1",
      title: "Top CBSE Academic Track Record",
      description: "Unprecedented 100% pass record in Class X and XI/XII board examinations for 15+ years straight.",
      icon: "Award"
    },
    {
      id: "w_2",
      title: "Highly Qualified Staff (PGT)",
      description: "Our instructors average over 12+ years of senior PGT experience, hold master degrees, and are highly committed mentors.",
      icon: "Users"
    },
    {
      id: "w_3",
      title: "World Class Laboratory Infrastructure",
      description: "Comprehensive scientific rigs, Lego robotics hubs, automated software frameworks, and spacious reading complexes.",
      icon: "FlaskConical"
    },
    {
      id: "w_4",
      title: "Holistic Development Strategy",
      description: "Ensuring athletic rigors, Carnatic melodies, arts classes, Vedic math training, and active community outreach setups.",
      icon: "Heart"
    }
  ]
};
