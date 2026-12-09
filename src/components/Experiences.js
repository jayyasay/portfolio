import styled from "styled-components";
import philippineFlag from "../assets/phi.png";
import uaeFlag from "../assets/uae.png";
import ausFlag from "../assets/aus.png";
import { motion } from "framer-motion";

const Section = styled.section`
  max-width: 1120px;
  margin: 0 auto;
  padding: 72px 20px;
  background: radial-gradient(circle at 50% 50%, #1e3a8a 0%, #0b0d12 100%);
  border-radius: 32px;
  @media screen and (min-width: 768px) {
    padding: 72px 40px;
  }
`;

const SectionTitle = styled(motion.h2)`
  margin: 0 0 16px;
  font-size: clamp(2rem, 5vw, 3.5rem);
  line-height: 1.05;
  letter-spacing: -0.04em;
  color: #f8fafc;
`;

const SectionDesc = styled.p`
  margin: 0 0 32px;
  max-width: 58ch;
  color: #94a3b8;
  line-height: 1.75;
  font-size: 1rem;
`;

const CountryCard = styled(motion.div)`
  margin-bottom: 20px;
  padding: 22px;
  border-radius: 28px;
  background: radial-gradient(
    circle at 30% 0%,
    rgba(30, 58, 138, 0.15) 0%,
    #10141c 60%
  );
  border: 1px solid rgba(30, 58, 138, 0.3);
  box-shadow:
    0 18px 40px rgba(0, 0, 0, 0.35),
    0 1px 0 rgba(255, 255, 255, 0.03) inset;

  @media screen and (min-width: 768px) {
    padding: 28px;
    margin-bottom: 24px;
  }
`;

const CountryWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media screen and (min-width: 768px) {
    display: grid;
    grid-template-columns: 260px minmax(0, 1fr);
    gap: 28px;
    align-items: start;
  }
`;

const FlexWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

const InnerWrapper = styled.div`
  width: 100%;
`;

const ExperienceWrapper = styled.div`
  transition: all 0.25s ease;
  padding: 18px;
  border-radius: 22px;
  background: rgba(15, 23, 42, 0.5);
  border: 1px solid rgba(30, 58, 138, 0.2);

  @media screen and (min-width: 768px) {
    padding: 22px;
  }

  &:hover {
    background: rgba(19, 26, 35, 0.7);
    border-color: rgba(30, 58, 138, 0.35);
    transform: translateY(-2px);
    box-shadow: 0 14px 30px rgba(0, 0, 0, 0.28);
  }

  .with-link {
    margin: 14px 0 0;
    color: #cbd5e1;
    line-height: 1.75;
    font-size: 0.98rem;
  }

  .with-link a {
    color: #ffffff;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .with-link a:hover {
    color: #e2e8f0;
  }
`;

const CountryHeader = styled.h3`
  align-self: flex-start;
  font-size: 1.2rem;
  margin: 0;
  display: inline-flex;
  gap: 10px;
  align-items: center;
  color: #f8fafc;
  line-height: 1.2;

  @media screen and (min-width: 768px) {
    font-size: 1.4rem;
  }
`;

const Date = styled.p`
  padding: 0;
  margin: 8px 0 0;
  color: #94a3b8;
  line-height: 1.5;
  font-size: 0.95rem;
`;

const Company = styled.h4`
  margin: 0;
  font-size: 1.1rem;
  line-height: 1.25;
  color: #ffffff;

  @media screen and (min-width: 768px) {
    font-size: 1.2rem;
  }
`;

const Position = styled.p`
  margin: 6px 0 0 !important;
  color: #cbd5e1;
  font-size: 0.97rem;
  line-height: 1.5;
`;

const Flags = styled.img`
  height: 20px;
  width: auto;
  border-radius: 4px;
`;

const Ul = styled.ul`
  margin: 18px 0 0;
  padding: 0;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const Skill = styled.li`
  list-style: none;
  color: #e2e8f0;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  padding: 7px 12px;
  border-radius: 999px;
  font-size: 12px;
  line-height: 1;
`;

const ExperienceDate = styled.span`
  display: inline-flex;
  align-self: flex-start;
  margin-bottom: 10px;
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #94a3b8;
  font-size: 12px;
  font-weight: 600;
`;

const headerVariants = {
  hidden: { x: -40, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.5 } },
};

const wrapperVariants = {
  hidden: { y: 24, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
};

const Experiences = () => {
  const myExperiences = [
    {
      country: "Australia (Remote)",
      flagAlt: "Australian Flag",
      flagSrc: ausFlag,
      date: "December 2024 - Present",
      experiences: [
        {
          company: "Wellness Marketing AU",
          position: "Freelance Web Developer",
          duration: "December 2024 - Present",
          experience: [
            "Built a Shopify ordering flow for plan-managed NDIS customers. Shoppers enter their plan manager’s details in the cart, and a Cloudflare Worker creates a draft order and sends the manager an invoice.",
            "Built size guides, garment care sections, and product video pop-ups that store staff can update for each product using Shopify metafields.",
            "Updated a WooCommerce cricket camp booking form so families can register several players in one order, with each player’s details recorded and pricing based on group size.",
            "Built and launched the Koala Island Foundation website in WordPress and Elementor, tested its responsive layouts, and handed over a site backup.",
          ],
          technology: [
            "Shopify",
            "Liquid",
            "Shopify Metafields",
            "Cloudflare Workers",
            "WordPress",
            "WooCommerce",
            "Elementor",
            "QA / Testing",
          ],
        },
      ],
    },
    {
      country: "United Arab Emirates",
      flagAlt: "United Arab Emirates Flag",
      flagSrc: uaeFlag,
      date: "2021 - 2025",
      experiences: [
        {
          company: "Holiday Factory",
          position: "Frontend Web Developer",
          duration: "May 2021 - October 2025",
          experience: [
            "Built more than 100 mobile-friendly campaign and offer pages for bank promotions, public holidays, and travel deals. Customers bought more than 5,000 vouchers through these pages.",
            "Connected deal pages to backend pricing data with JavaScript, cutting price update time by 80%.",
            "Helped rebuild the booking engine with JavaScript, jQuery, and JSP, building more than 50 JSP components and contributing to the one-time password verification flow.",
            "Led frontend development for the Georgia website and built pages for Holiday Factory Premium.",
          ],
          technology: [
            "React",
            "JavaScript",
            "jQuery",
            "JSP",
            "HTML",
            "CSS",
            "Grid",
            "Flexbox",
            "Fetch API",
            "REST API",
            "Google Analytics",
            "MoEngage",
            "Git / GitHub",
            "Jira",
            "Figma",
            "Photoshop",
          ],
        },
      ],
    },
    {
      country: "Philippines",
      flagSrc: philippineFlag,
      flagAlt: "Philippines Flag",
      date: "2010 - 2021",
      experiences: [
        {
          company: "TELUS International Philippines",
          position: "Intermediate Web Developer • Team Leader",
          duration: "December 2014 - March 2021",
          experience: [
            "Built product and plan pages for flagship device launches, supporting more than 1,000 orders from business customers.",
            "Shortened the ordering process by carrying the customer’s selected device and plan from the landing page into checkout.",
            "Worked with stakeholders on content and design requirements and trained product owners and QA colleagues on the CMS and launch process.",
            "Joined as a web developer in 2014, earned a promotion in 2017, and went on to lead nine web developers and one .NET developer.",
          ],
          technology: [
            "Ruby on Rails",
            "JavaScript",
            "HTML",
            "CSS",
            "Contentful",
            "CMS",
            "Git / GitHub",
            "Agile",
            "Team Leadership",
          ],
        },
        {
          company: "HSBC Electronic Data Processing",
          position: "Web Associate, promoted to Web Production Officer in 2013",
          duration: "June 2010 - December 2014",
          experience: [
            "Maintained HSBC’s public websites and intranet using Sitecore and internal CMS platforms, reviewing updates against the bank’s publishing standards.",
            "Documented publishing and quality checks for ISO certification, trained colleagues on the process, and helped them write their own procedures.",
          ],
          technology: [
            "Sitecore",
            "CMS",
            "HTML",
            "CSS",
            "Quality Assurance",
            "Documentation",
            "Process Improvement",
            "Web Production",
          ],
        },
      ],
    },
  ];

  return (
    <Section id="experiences">
      <SectionTitle
        variants={headerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
      >
        Experiences
      </SectionTitle>

      <SectionDesc>
        A snapshot of the teams, regions, and products I've worked on across
        frontend development, digital experiences, and web operations.
      </SectionDesc>

      {myExperiences.map((countryData) => (
        <CountryCard
          key={countryData.country}
          variants={wrapperVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
        >
          <CountryWrapper>
            <FlexWrapper>
              <CountryHeader>
                {countryData.country}
                <Flags src={countryData.flagSrc} alt={countryData.flagAlt} />
              </CountryHeader>
              <Date>{countryData.date}</Date>
            </FlexWrapper>

            <FlexWrapper>
              {countryData.experiences.map((experience) => (
                <InnerWrapper
                  key={`${experience.company}-${experience.position}-${experience.duration}`}
                >
                  <ExperienceWrapper>
                    {experience.duration && (
                      <ExperienceDate>{experience.duration}</ExperienceDate>
                    )}

                    <Company>{experience.company}</Company>
                    <Position>{experience.position}</Position>

                    <ul style={{ margin: "12px 0 0", paddingLeft: "20px" }}>
                      {experience.experience.map((detail, detailIndex) => (
                        <li
                          key={detailIndex}
                          style={{ marginBottom: "8px", color: "#cbd5e1" }}
                        >
                          {detail}
                        </li>
                      ))}
                    </ul>

                    <Ul>
                      {experience.technology.map((technology, techIndex) => (
                        <Skill key={techIndex}>{technology}</Skill>
                      ))}
                    </Ul>
                  </ExperienceWrapper>
                </InnerWrapper>
              ))}
            </FlexWrapper>
          </CountryWrapper>
        </CountryCard>
      ))}
    </Section>
  );
};

export default Experiences;
