import React from "react";
import {
  TestimonialsContainer,
  InnerContainer,
  HeaderContainer,
  Title,
  Grid,
  Card,
  Quote,
  Person,
  Avatar,
  PersonInfo,
  Name,
  Role,
  Meta,
  SourceLink,
} from "./styles/Testimonials.styles";
import { FaLinkedin } from "react-icons/fa";

const LINKEDIN_RECOMMENDATIONS =
  "https://www.linkedin.com/in/andrewgomez1992/details/recommendations/";

const testimonials = [
  {
    name: "Bryan Hawkins",
    role: "Senior Product Engineer & Tech Lead, Thryv",
    meta: "Managed Andrew directly",
    initials: "BH",
    quote: (
      <>
        During our time working together, Andrew consistently demonstrated his
        ability to <strong>tackle complex technical challenges</strong> and
        deliver meaningful improvements to our company&rsquo;s core product. His
        contributions spanned both frontend and backend development, including
        complex API integrations and the development of Marketing
        Center&rsquo;s <strong>in-app checkout and subscription management</strong>{" "}
        functionality, <strong>integrating with Recurly</strong> to support
        billing, plan changes, and the{" "}
        <strong>full subscription lifecycle</strong>. Andrew brings a strong
        understanding of <strong>software architecture</strong>, exceptional
        problem-solving skills, and the ability to translate complicated
        business requirements into scalable, reliable solutions that make a real
        impact.
      </>
    ),
  },
  {
    name: "Thanh Ly",
    role: "Fullstack Software Engineer, Thryv",
    meta: "Worked with Andrew on the same team",
    initials: "TL",
    quote: (
      <>
        He is <strong>consistently reliable</strong> and knows his craft well. He
        never lets an unfamiliar problem stay that way; he learns it before our
        next conversation. We worked together on many full-stack web projects,
        and he <strong>delivered every one at the highest level of quality</strong>,
        from new web interfaces to complex APIs taken from spec to production.
        One of the most significant was the{" "}
        <strong>billing and subscription flow</strong> that lets customers manage
        their own subscriptions and billing information.
      </>
    ),
  },
  {
    name: "James Reeves",
    role: "Software Engineer III, Tinder",
    meta: "Mentored Andrew",
    initials: "JR",
    quote: (
      <>
        His <strong>attention to detail</strong> and willingness to learn, grow
        and positive attitude have only improved. He has a unique way of viewing
        the world, which allows him to solve various challenges and problems
        using not only critical thinking but also creativity. He would be a{" "}
        <strong>great addition to any team</strong>.
      </>
    ),
  },
];

const Testimonials = () => {
  return (
    <TestimonialsContainer id="testimonials">
      <InnerContainer>
        <HeaderContainer>
          <Title>
            <p>WHAT PEOPLE SAY</p>
          </Title>
          <div>
            Recommendations from the engineers and leads I worked with at Thryv.
          </div>
        </HeaderContainer>

        <Grid>
          {testimonials.map((t) => (
            <Card key={t.name}>
              <Quote>{t.quote}</Quote>
              <Person>
                <Avatar aria-hidden="true">{t.initials}</Avatar>
                <PersonInfo>
                  <Name>{t.name}</Name>
                  <Role>{t.role}</Role>
                  <Meta>{t.meta}</Meta>
                </PersonInfo>
              </Person>
            </Card>
          ))}
        </Grid>

        <SourceLink
          href={LINKEDIN_RECOMMENDATIONS}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin /> Read these on LinkedIn
        </SourceLink>
      </InnerContainer>
    </TestimonialsContainer>
  );
};

export default Testimonials;
