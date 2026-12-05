import React from 'react';

const Section = ({ title, children }) => (
  <section>
    <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-4">{title}</h2>
    {children}
  </section>
);

const P = ({ children, className = '' }) => (
  <p className={`text-sm sm:text-base text-gray-600 ${className}`}>{children}</p>
);

const UL = ({ children }) => (
  <ul className="list-disc list-inside text-sm sm:text-base text-gray-600 mt-2 space-y-2">{children}</ul>
);

const A = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{children}</a>
);

const TroskiPrivacyPolicy = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 flex flex-col items-center p-4 pt-24">
    <div className="p-4 sm:p-6 md:p-8 w-full max-w-3xl space-y-6 sm:space-y-8">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 text-center">Troski Simulator - Privacy Policy</h1>

      <section>
        <P><strong>Last Updated:</strong> December 2026</P>
        <P className="mt-4">
          Troski Simulator ("the Game") is a mobile driving game developed by <strong>SBMind Interactive</strong> and published by <strong>SBMind Technologies</strong> ("we", "us"). This policy explains what information is handled when you play.
        </P>
        <P className="mt-2">
          In short: the Game has <strong>no account or sign-up</strong>, we do not run servers that collect your personal information, and the Game earns money from <strong>advertising</strong> provided by third parties, who do receive some data from your device.
        </P>
      </section>

      <Section title="1. Information kept on your device">
        <P>Your progress, vehicles, settings, virtual money, any player name you type and your advertising choice are saved on your own device. We do not receive them. Uninstalling the Game or clearing its data removes them.</P>
      </Section>

      <Section title="2. Advertising">
        <P>The Game shows rewarded and full-screen ads using <strong>Unity LevelPlay (ironSource)</strong> and may use <strong>Unity Ads</strong>. These providers and their advertising partners may collect and use:</P>
        <UL>
          <li>your device's advertising ID;</li>
          <li>your IP address, from which an approximate location (such as country or city) can be worked out;</li>
          <li>device and app information, such as model, operating system, language, screen size and network type;</li>
          <li>how you interact with ads, and technical or diagnostic information about ad delivery.</li>
        </UL>
        <P className="mt-2">This is used to show and measure ads, limit how often you see them, give you in-game rewards, and prevent fraud. Their own policies apply: <A href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Unity privacy policy for players</A> and <A href="https://unity.com/legal/privacy-policy">Unity Privacy Policy</A>.</P>
      </Section>

      <Section title="3. Your advertising choices">
        <UL>
          <li>When you first reach the main menu, the Game asks whether our ad partners may show ads suited to you. If you say <strong>No thanks</strong>, you still see ads, but we tell the ad provider you have not consented to personalised ads.</li>
          <li>On Android you can reset or delete your advertising ID in <strong>Settings &gt; Google &gt; Ads</strong>.</li>
          <li>To be asked again, clear the Game's data or reinstall it (this also removes your saved progress), or write to us.</li>
        </UL>
      </Section>

      <Section title="4. Internet radio">
        <P>The in-game radio looks up stations through the public <A href="https://www.radio-browser.info/">radio-browser.info</A> directory and plays them directly from each station's own server. Those services receive your IP address and ordinary technical request details, as any website would.</P>
      </Section>

      <Section title="5. Permissions the Game uses">
        <UL>
          <li><strong>Internet and network state:</strong> ads and radio.</li>
          <li><strong>Advertising ID and ad measurement:</strong> advertising.</li>
          <li><strong>Notifications:</strong> reminders created on your own device; you can turn them off in your device settings.</li>
          <li><strong>Vibration:</strong> game and controller feedback.</li>
          <li><strong>Storage:</strong> to read or save game files such as pictures on your device, where your Android version requires it.</li>
        </UL>
        <P className="mt-2">The Game does not ask for your contacts, precise (GPS) location, camera or microphone.</P>
      </Section>

      <Section title="6. Children">
        <P>The Game is not directed at children. If you believe a child has provided personal information through the Game, contact us and we will help.</P>
      </Section>

      <Section title="7. Keeping, sharing and protecting information">
        <P>We do not sell a database of players, because we do not keep one. Information collected by advertising providers is kept and protected by them under their policies, and may be processed in countries other than your own. If you email us, we keep your message only as long as needed to deal with it, unless the law requires longer.</P>
      </Section>

      <Section title="8. Your rights">
        <P>Depending on where you live, including under Ghana's Data Protection Act, 2012 (Act 843), you may have the right to ask for access to, correction of or deletion of personal information, or to object to its use. Write to us and we will respond or direct you to the provider that holds the information.</P>
      </Section>

      <Section title="9. Changes">
        <P>We may update this policy. The new version will be posted on this page with a new date.</P>
      </Section>

      <Section title="10. Contact">
        <P>SBMind Technologies (publisher) / SBMind Interactive (developer)<br />Email: <strong>info@sbmindtechnologies.com</strong></P>
      </Section>

      <div className="text-center">
        <a href="/" className="inline-block bg-blue-600 text-white p-2 sm:p-3 rounded-lg font-semibold">Back to Home</a>
      </div>
    </div>
  </div>
);

export default TroskiPrivacyPolicy;
