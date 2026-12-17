"use client";

import PageTitle from "@/components/pageTitle";
import SlideUp from "@/utils/animations/slideUp";
import Link from "next/link";
import React, { useState } from "react";

/* ── FAQ Accordion Item ────────────────────────────── */
const FaqItem = ({ question, answer, isOpen, onToggle }) => (
  <div
    className={`svc-faq__item ${isOpen ? "svc-faq__item--open" : ""}`}
    onClick={onToggle}
  >
    <div className="svc-faq__question">
      <span>{question}</span>
      <i className={`fa-solid ${isOpen ? "fa-minus" : "fa-plus"}`} />
    </div>
    <div className="svc-faq__answer">
      <p>{answer}</p>
    </div>
  </div>
);

const ServiceDetailClient = ({ service }) => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      <PageTitle title={service.title} currentPage={service.title} />

      <article className="service__details py__130">
        <div className="container">
          {/* ── Hero Image ──────────────────────────── */}
          <div className="svc-hero__img-wrap">
            <img
              src={service.heroImage}
              alt={service.title}
              className="svc-hero__img"
            />
            <div className="svc-hero__overlay">
              <h1 className="svc-hero__overlay-title">{service.title}</h1>
            </div>
          </div>

          {/* ── Intro Section ──────────────────────── */}
          <div className="svc-intro pt__60">
            <SlideUp>
              <span className="svc-label">Overview</span>
              <h2 className="t__54 svc-intro__title">{service.title}</h2>
            </SlideUp>
            <div className="svc-intro__body">
              {service.intro.map((paragraph, i) => (
                <SlideUp key={i} delay={i + 1}>
                  <p className="svc-intro__para">{paragraph}</p>
                </SlideUp>
              ))}
            </div>
          </div>

          {/* ── Stats Bar ──────────────────────────── */}
          {service.stats && (
            <SlideUp>
              <div className="svc-stats">
                {service.stats.map((stat, i) => (
                  <div className="svc-stats__item" key={i}>
                    <span className="svc-stats__value">{stat.value}</span>
                    <span className="svc-stats__label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </SlideUp>
          )}

          {/* ── What We Deliver + Image ────────────── */}
          <div className="svc-deliver pt__60">
            <div className="row align-items-center">
              <SlideUp className="col-lg-6 mb-4 mb-lg-0">
                <div className="svc-deliver__img-wrap">
                  <img
                    src={service.secondaryImage}
                    alt="What we deliver"
                    className="svc-deliver__img"
                  />
                </div>
              </SlideUp>
              <SlideUp className="col-lg-6" delay={2}>
                <div className="svc-deliver__content">
                  <span className="svc-label">What We Deliver</span>
                  <h3 className="t__28 mb-4">
                    Capabilities that drive results
                  </h3>
                  <ul className="svc-deliver__list">
                    {service.highlights.map((item, i) => (
                      <li key={i} className="svc-deliver__list-item">
                        <span className="svc-deliver__check">
                          <i className="fa-solid fa-check" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </SlideUp>
            </div>
          </div>

          {/* ── How We Work ────────────────────────── */}
          <div className="svc-process pt__60">
            <SlideUp>
              <span className="svc-label">Our Process</span>
              <h3 className="t__28 mb-5">How we work</h3>
            </SlideUp>
            <div className="svc-process__timeline">
              {service.process.map((step, i) => {
                const [stepTitle, ...descParts] = step.split(": ");
                const stepDesc = descParts.join(": ");
                return (
                  <SlideUp key={i} delay={i + 1}>
                    <div className="svc-process__step">
                      <div className="svc-process__number">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <div className="svc-process__content">
                        <h5 className="svc-process__step-title">{stepTitle}</h5>
                        {stepDesc && (
                          <p className="svc-process__step-desc">{stepDesc}</p>
                        )}
                      </div>
                    </div>
                  </SlideUp>
                );
              })}
            </div>
          </div>

          {/* ── Tools & Technologies ───────────────── */}
          {service.tools && (
            <div className="svc-tools pt__60">
              <SlideUp>
                <span className="svc-label">Tools & Technologies</span>
                <h3 className="t__28 mb-4">What powers our work</h3>
              </SlideUp>
              <SlideUp delay={2}>
                <div className="svc-tools__grid">
                  {service.tools.map((tool, i) => (
                    <div className="svc-tools__badge" key={i}>
                      {tool}
                    </div>
                  ))}
                </div>
              </SlideUp>
            </div>
          )}

          {/* ── Why It Matters + Tertiary Image ────── */}
          <div className="svc-why pt__60">
            <div className="row align-items-center">
              <SlideUp className="col-lg-6 order-lg-2 mb-4 mb-lg-0">
                <div className="svc-why__img-wrap">
                  <img
                    src={service.tertiaryImage || service.secondaryImage}
                    alt="Why it matters"
                    className="svc-why__img"
                  />
                </div>
              </SlideUp>
              <SlideUp className="col-lg-6 order-lg-1" delay={2}>
                <div className="svc-why__content">
                  <span className="svc-label">Why It Matters</span>
                  <h3 className="t__28 mb-3">The impact on your business</h3>
                  <p className="svc-why__blurb">{service.benefitsBlurb}</p>
                </div>
              </SlideUp>
            </div>
          </div>

          {/* ── FAQ Section ────────────────────────── */}
          {service.faqs && service.faqs.length > 0 && (
            <div className="svc-faq pt__60">
              <SlideUp>
                <span className="svc-label">FAQ</span>
                <h3 className="t__28 mb-4">Frequently asked questions</h3>
              </SlideUp>
              <SlideUp delay={2}>
                <div className="svc-faq__list">
                  {service.faqs.map((faq, i) => (
                    <FaqItem
                      key={i}
                      question={faq.question}
                      answer={faq.answer}
                      isOpen={openFaq === i}
                      onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                    />
                  ))}
                </div>
              </SlideUp>
            </div>
          )}

          {/* ── CTA Section ────────────────────────── */}
          <div className="svc-cta pt__60">
            <SlideUp>
              <div className="svc-cta__box">
                <div className="svc-cta__content">
                  <h3 className="svc-cta__title">Ready to get started?</h3>
                  <p className="svc-cta__text">{service.closing}</p>
                </div>
                <div className="svc-cta__actions">
                  <Link
                    href="/contact"
                    className="common__btn text-decoration-none d-inline-flex align-items-center gap-2"
                  >
                    <span>Contact Us</span>
                    <i className="fa-solid fa-arrow-right" />
                  </Link>
                  <Link href="/services" className="svc-cta__link">
                    View all services
                    <i className="fa-solid fa-arrow-right" />
                  </Link>
                </div>
              </div>
            </SlideUp>
          </div>
        </div>
      </article>
    </>
  );
};

export default ServiceDetailClient;
