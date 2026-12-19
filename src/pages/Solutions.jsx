import React from 'react';
import { Outlet } from 'react-router-dom';
import './Solutions.css';

export default function Solutions() {
  return (
    <div className="solutions-page">
      <header>
        <h1>AI Development</h1>
        <p>Integrate advanced AI solutions to enhance your business operations.</p>
      </header>
      <section>
        <h2>Custom Software Development</h2>
        <p>Develop bespoke software tailored to your specific needs and goals.</p>
      </section>
      <section>
        <h2>Web Applications</h2>
        <p>Build scalable, user-friendly web applications that drive your digital transformation.</p>
      </section>
      <section>
        <h2>Business Automation</h2>
        <p>Streamline your processes with automated tools to increase efficiency and productivity.</p>
      </section>
      <section>
        <h2>Technology Consulting</h2>
        <p>Get expert advice on the latest technology trends and solutions for your business.</p>
      </section>
      <Outlet />
    </div>
  );
}
