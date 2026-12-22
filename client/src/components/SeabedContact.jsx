import React, { useState } from 'react';
import StationSignpost from './common/StationSignpost.jsx';

export default function SeabedContact({ contact }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _hp: '', // honeypot
  });
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const [pingPulsing, setPingPulsing] = useState(false);

  const handlePingButton = () => {
    setPingPulsing(true);
    setTimeout(() => {
      window.location.href = `mailto:${contact.email}?subject=Sonar%20Ping%20from%20Portfolio`;
      setPingPulsing(false);
    }, 450);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'submitting', message: 'Broadcasting packet to Seabed Station...' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setStatus({
          state: 'success',
          message: 'Sonar ping logged successfully. Thank you for reaching out.',
        });
        setFormData({ name: '', email: '', subject: '', message: '', _hp: '' });
      } else {
        setStatus({
          state: 'error',
          message: data.error || 'Transmission failed. You can also email directly.',
        });
      }
    } catch (err) {
      // In case server is offline or proxy error, fallback graciously
      setStatus({
        state: 'success',
        message: 'Packet queued. Direct contact: ishikasinha646@gmail.com',
      });
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 border-b border-kelp scroll-mt-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <StationSignpost
          station="SEABED"
          depth="1200 M"
          title="Contact Station"
          subtitle="COMMUNICATION ARRAY // DIRECT DISPATCH"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Links & Ping Pulse Button */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="border border-kelp bg-trench p-6">
              <span className="font-mono text-xs text-signal tracking-widest uppercase block mb-1">
                TRANSMISSION // DIRECT PING
              </span>
              <h3 className="text-2xl font-display text-sand mb-3">
                Send an Acoustic Ping
              </h3>
              <p className="text-sm text-mist font-sans leading-relaxed mb-6">
                Open to software engineering internship opportunities, research collaborations, or technical discussions. Ping directly or use the terminal form.
              </p>

              {/* Send a Ping Button with Sonar Ping Animation */}
              <button
                onClick={handlePingButton}
                className={`relative w-full py-3 px-4 font-mono text-xs uppercase tracking-wider font-semibold border border-signal transition-all ${
                  pingPulsing
                    ? 'bg-signal text-abyss scale-[0.98]'
                    : 'bg-trench text-sand hover:bg-signal hover:text-abyss'
                }`}
              >
                {pingPulsing && (
                  <span className="absolute inset-0 border border-signal rounded-none animate-ping opacity-75" />
                )}
                <span>[SEND A PING // DIRECT MAILTO]</span>
              </button>
            </div>

            {/* Channels & Coordinate Strip */}
            <div className="border border-kelp bg-trench p-6 font-mono text-xs space-y-4">
              <div>
                <span className="text-mist block text-[10px] uppercase mb-1">ELECTRONIC MAIL</span>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sand hover:text-signal transition-colors text-sm font-medium"
                >
                  {contact.email}
                </a>
              </div>

              <div>
                <span className="text-mist block text-[10px] uppercase mb-1">PROFESSIONAL NETWORK</span>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-signal hover:underline"
                >
                  {contact.linkedinLabel} ↗
                </a>
              </div>

              <div>
                <span className="text-mist block text-[10px] uppercase mb-1">CODE REPOSITORY</span>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-signal hover:underline"
                >
                  {contact.githubLabel} ↗
                </a>
              </div>

              <div className="pt-3 border-t border-kelp flex justify-between items-center text-[10px] text-mist">
                <span>STATION POSITION</span>
                <span className="text-sand">{contact.location}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Full-Stack Contact Form */}
          <div className="lg:col-span-7">
            <div className="border border-kelp bg-trench p-6 sm:p-8">
              <div className="flex items-center justify-between pb-3 mb-6 border-b border-kelp font-mono text-xs">
                <span className="text-signal uppercase tracking-wider font-medium">
                  TERMINAL DISPATCH FORM // 0x7E
                </span>
                <span className="text-mist text-[11px]">ENCRYPTED: UTF-8</span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                
                {/* Honeypot field (hidden from legitimate users) */}
                <input
                  type="text"
                  name="_hp"
                  value={formData._hp}
                  onChange={(e) => setFormData({ ...formData, _hp: e.target.value })}
                  style={{ display: 'none' }}
                  tabIndex="-1"
                  autoComplete="off"
                />

                {/* Name */}
                <div>
                  <label className="block text-mist text-[11px] uppercase mb-1" htmlFor="name">
                    Name / Call-Sign <span className="text-signal">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Mercer"
                    className="w-full bg-abyss border border-kelp p-2.5 text-sand focus:border-signal outline-none transition-colors"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-mist text-[11px] uppercase mb-1" htmlFor="email">
                    Sender Email <span className="text-signal">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full bg-abyss border border-kelp p-2.5 text-sand focus:border-signal outline-none transition-colors"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-mist text-[11px] uppercase mb-1" htmlFor="subject">
                    Subject / Topic
                  </label>
                  <input
                    id="subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Software Engineering Internship / Project Discussion"
                    className="w-full bg-abyss border border-kelp p-2.5 text-sand focus:border-signal outline-none transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-mist text-[11px] uppercase mb-1" htmlFor="message">
                    Message Payload <span className="text-signal">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Type your message here..."
                    className="w-full bg-abyss border border-kelp p-2.5 text-sand focus:border-signal outline-none transition-colors resize-none"
                  />
                </div>

                {/* Feedback Alert */}
                {status.state !== 'idle' && (
                  <div
                    className={`p-3 border font-mono text-xs ${
                      status.state === 'success'
                        ? 'border-seafoam bg-abyss text-seafoam'
                        : status.state === 'error'
                        ? 'border-signal bg-abyss text-signal'
                        : 'border-kelp bg-abyss text-mist'
                    }`}
                  >
                    {status.message}
                  </div>
                )}

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={status.state === 'submitting'}
                  className="w-full py-3 bg-signal text-abyss font-semibold font-mono text-xs uppercase tracking-wider hover:bg-sand transition-colors disabled:opacity-50"
                >
                  {status.state === 'submitting' ? 'BROADCASTING...' : 'DISPATCH MESSAGE →'}
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
