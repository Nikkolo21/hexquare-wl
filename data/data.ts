export interface PartnerFeature {
  route: string;
  isBlocked: boolean;
}

export interface PartnerFeatures {
  auth: PartnerFeature
  articles: PartnerFeature
  about: PartnerFeature
}
export type Data = {
  id: number;
  logoURL: string;
  name: string;
  description: string;
  websiteURL: string;
  linkedinURL: string;
  facebookURL: string;
  instagramURL: string;
  twitterURL: string;
  features: Partial<PartnerFeatures>;
}

export type DataKey = "hexquare" | "cisco";

export const DATA: Record<DataKey, Data> = {
  hexquare: {
    id: 1,
    logoURL: "",
    name: "Hexquare",
    description: "Hexquare is a software development company that provides software development services to businesses.",
    websiteURL: "https://hexquare.com",
    linkedinURL: "https://www.linkedin.com/company/hexquare",
    facebookURL: "https://www.facebook.com/hexquare",
    instagramURL: "https://www.instagram.com/hexquare",
    twitterURL: "https://www.twitter.com/hexquare",
    features: {
      about: {
        route: "/about",
        isBlocked: true,
      }
    }
  },
  cisco: {
    id: 2,
    logoURL: "",
    name: "Cisco",
    description: "Cisco is a technology company that provides networking and security solutions to businesses.",
    websiteURL: "https://cisco.com",
    linkedinURL: "https://www.linkedin.com/company/cisco",
    facebookURL: "https://www.facebook.com/cisco",
    instagramURL: "https://www.instagram.com/cisco",
    twitterURL: "https://www.twitter.com/cisco",
    features: {
      about: {
        route: "/about",
        isBlocked: false,
      }
    }
  },
}