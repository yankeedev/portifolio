import { useEffect, useRef, useState } from 'react'
import { profile } from '../data'
import {
  ArrowUpRightIcon,
  CopyIcon,
  DiscordIcon,
  LinkedInIcon,
  MailIcon,
  StackOverflowIcon,
} from './Icons'
import SectionHeading from './SectionHeading'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    }
  }, [])

  const copyDiscord = async () => {
    let success = false

    try {
      await navigator.clipboard.writeText(profile.discord)
      success = true
    } catch {
      const input = document.createElement('textarea')
      input.value = profile.discord
      input.setAttribute('readonly', '')
      input.style.position = 'fixed'
      input.style.opacity = '0'
      document.body.appendChild(input)
      input.select()
      success = document.execCommand('copy')
      input.remove()
    }

    setCopied(success)
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section className="section section--contact" id="contact">
      <div className="container">
        <div className="contact-panel reveal">
          <div className="contact-copy">
            <SectionHeading
              eyebrow="04 / Contact"
              title="Let's make something good."
              description="I am looking for internships, graduate roles and collaborations. Reach me on any of these channels — my inbox is open."
            />
          </div>

          <div className="contact-actions">
            <a className="button button--light contact-email-button" href={`mailto:${profile.email}`}>
              <MailIcon className="button-icon" />
              <span>Email me</span>
              <ArrowUpRightIcon className="button-arrow" />
            </a>

            <div className="contact-list">
              <div className="contact-item">
                <span className="contact-icon contact-icon--discord">
                  <DiscordIcon />
                </span>
                <span className="contact-item-text">
                  <span>Discord</span>
                  <strong>{profile.discord}</strong>
                </span>
                <button
                  className={`copy-button${copied ? ' is-copied' : ''}`}
                  type="button"
                  onClick={copyDiscord}
                  aria-label={`Copy Discord username ${profile.discord}`}
                >
                  <CopyIcon />
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <a
                className="contact-item"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-icon contact-icon--linkedin">
                  <LinkedInIcon />
                </span>
                <span className="contact-item-text">
                  <span>LinkedIn</span>
                  <strong>emery-barame</strong>
                </span>
                <ArrowUpRightIcon className="contact-arrow" />
              </a>

              <a
                className="contact-item"
                href={profile.stackOverflow}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-icon contact-icon--stackoverflow">
                  <StackOverflowIcon />
                </span>
                <span className="contact-item-text">
                  <span>Stack Overflow</span>
                  <strong>yankee</strong>
                </span>
                <ArrowUpRightIcon className="contact-arrow" />
              </a>
            </div>

            <p className="contact-email">{profile.email}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
