"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    category: "",
    competitor: "",
    budget: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you! We'll deliver your custom competitive intelligence report within 48 hours.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1628] via-[#1A2332] to-[#0A1628]">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.1)_0%,_transparent_70%)]"></div>
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-blue-400 text-sm font-semibold mb-4 tracking-wide uppercase">
              FeedMob 2.0 presents
            </p>
            <h1 className="text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Eliminate Your Competitive{" "}
              <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                Blind Spots
              </span>
            </h1>
            <p className="text-2xl text-gray-300 mb-6">
              AI that guarantees you win. Human insight that keeps you there.
            </p>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Autonomous competitive intelligence that monitors your market 24/7, surfaces opportunities before your competitors see them, and delivers bespoke strategic playbooks—so you can operate with Fortune 500 intelligence.
            </p>
            <div className="flex gap-4 flex-wrap">
              <a
                href="#cta"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-lg hover:from-blue-500 hover:to-blue-400 transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50"
              >
                See Your Blind Spots
              </a>
              <button className="px-8 py-4 border border-blue-500/50 text-blue-400 font-semibold rounded-lg hover:bg-blue-500/10 transition-all">
                Watch 2-min demo
              </button>
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/20">
              <Image
                src="/images/generated_1769812796105_1.jpg"
                alt="Competitive Intelligence Dashboard"
                width={800}
                height={450}
                className="w-full h-auto"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 to-transparent"></div>
            </div>

            {/* Floating notification */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="absolute -bottom-6 -left-6 bg-[#1A2332]/90 backdrop-blur-xl border border-blue-500/30 rounded-xl p-4 shadow-xl"
            >
              <p className="text-sm text-gray-300 mb-1">⚡ Alert</p>
              <p className="text-white font-semibold">Competitor launched TikTok campaign</p>
              <p className="text-xs text-blue-400 mt-1">2 minutes ago</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Problem Statement Section */}
      <section className="py-20 px-6 bg-[#0A1628]/50 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-white mb-4">
              Why Ambitious Brands Stay Stuck at #2
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              You're executing. You're spending. But your competitors always seem one step ahead.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Pain Point 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-[#1A2332]/80 backdrop-blur-sm border border-blue-500/10 rounded-xl p-6 hover:border-blue-500/30 transition-all hover:transform hover:-translate-y-2"
            >
              <div className="mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/images/generated_1769812830158_1.jpg"
                  alt="Too Late Alert"
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">You Find Out Too Late</h3>
              <p className="text-gray-400 leading-relaxed">
                By the time you see your competitor's new TikTok campaign or app store positioning, they've already captured market share. You're always reacting, never leading.
              </p>
            </motion.div>

            {/* Pain Point 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[#1A2332]/80 backdrop-blur-sm border border-blue-500/10 rounded-xl p-6 hover:border-blue-500/30 transition-all hover:transform hover:-translate-y-2"
            >
              <div className="mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/images/generated_1769812861031_1.jpg"
                  alt="Data Overload"
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Data Without Direction</h3>
              <p className="text-gray-400 leading-relaxed">
                You subscribe to tools that show you what competitors are doing. But knowing they bought Instagram ads doesn't tell you what YOU should do about it.
              </p>
            </motion.div>

            {/* Pain Point 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-[#1A2332]/80 backdrop-blur-sm border border-blue-500/10 rounded-xl p-6 hover:border-blue-500/30 transition-all hover:transform hover:-translate-y-2"
            >
              <div className="mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/images/generated_1769812887011_1.jpg"
                  alt="Resource Gap"
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">No Team, No Time</h3>
              <p className="text-gray-400 leading-relaxed">
                Fortune 500 brands have entire teams dedicated to competitive intelligence. You're a growth-stage company trying to compete without the resources.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solution Section - Three Pillars */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#0A1628] to-[#1A2332]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-blue-400 text-sm font-semibold mb-4 tracking-wide uppercase">
              THE SOLUTION
            </p>
            <h2 className="text-5xl font-bold text-white mb-4">
              Three Pillars. One Guarantee: You Win.
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Blind Spot is the autonomous competitive intelligence platform that closes the gap between you and market leaders.
            </p>
          </motion.div>

          <div className="space-y-16">
            {/* Pillar 1: Know Everything */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid lg:grid-cols-2 gap-8 items-center"
            >
              <div className="rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/generated_1769812925553_1.jpg"
                  alt="Know Everything"
                  width={700}
                  height={400}
                  className="w-full h-auto"
                />
              </div>
              <div className="relative">
                <div className="text-8xl font-bold text-blue-500/10 absolute -top-8 -left-4">01</div>
                <h3 className="text-4xl font-bold text-white mb-4 relative z-10">Know Everything</h3>
                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  Blind Spot researches your market 24/7—tracking competitor creatives, media buys, app store positioning, and emerging channels. You never get surprised. Our AI monitors what humans can't: hundreds of data sources, continuously, without fatigue.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start text-gray-300">
                    <span className="text-blue-400 mr-3">✓</span>
                    <span>Real-time competitor creative tracking</span>
                  </li>
                  <li className="flex items-start text-gray-300">
                    <span className="text-blue-400 mr-3">✓</span>
                    <span>Media spend & channel analysis</span>
                  </li>
                  <li className="flex items-start text-gray-300">
                    <span className="text-blue-400 mr-3">✓</span>
                    <span>App store & SEO positioning alerts</span>
                  </li>
                  <li className="flex items-start text-gray-300">
                    <span className="text-blue-400 mr-3">✓</span>
                    <span>Emerging platform early warnings</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Pillar 2: Act on What Matters */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid lg:grid-cols-2 gap-8 items-center"
            >
              <div className="lg:order-2 rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/generated_1769812949161_1.jpg"
                  alt="Act on What Matters"
                  width={700}
                  height={400}
                  className="w-full h-auto"
                />
              </div>
              <div className="lg:order-1 relative">
                <div className="text-8xl font-bold text-blue-500/10 absolute -top-8 -right-4">02</div>
                <h3 className="text-4xl font-bold text-white mb-4 relative z-10">Act on What Matters</h3>
                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  When an opportunity or threat emerges, we deliver a specific plan—not a dashboard to interpret, but a decision to make. Bespoke strategic playbooks tailored to your brand, your budget, your goals.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start text-gray-300">
                    <span className="text-blue-400 mr-3">✓</span>
                    <span>Opportunity alerts with action plans</span>
                  </li>
                  <li className="flex items-start text-gray-300">
                    <span className="text-blue-400 mr-3">✓</span>
                    <span>Threat mitigation strategies</span>
                  </li>
                  <li className="flex items-start text-gray-300">
                    <span className="text-blue-400 mr-3">✓</span>
                    <span>Channel-specific playbooks</span>
                  </li>
                  <li className="flex items-start text-gray-300">
                    <span className="text-blue-400 mr-3">✓</span>
                    <span>Budget-optimized recommendations</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Pillar 3: Execute if You Need Us */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid lg:grid-cols-2 gap-8 items-center"
            >
              <div className="rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/generated_1769812972031_1.jpg"
                  alt="Execute if You Need Us"
                  width={700}
                  height={400}
                  className="w-full h-auto"
                />
              </div>
              <div className="relative">
                <div className="text-8xl font-bold text-blue-500/10 absolute -top-8 -left-4">03</div>
                <h3 className="text-4xl font-bold text-white mb-4 relative z-10">Execute if You Need Us</h3>
                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  For channels where you lack internal capability—today that's CTV and emerging supply—our media arm runs the playbook on your behalf with transparent economics. Intelligence and execution, seamlessly integrated.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start text-gray-300">
                    <span className="text-blue-400 mr-3">✓</span>
                    <span>CTV campaign management</span>
                  </li>
                  <li className="flex items-start text-gray-300">
                    <span className="text-blue-400 mr-3">✓</span>
                    <span>Emerging channel expertise</span>
                  </li>
                  <li className="flex items-start text-gray-300">
                    <span className="text-blue-400 mr-3">✓</span>
                    <span>Transparent pricing & performance</span>
                  </li>
                  <li className="flex items-start text-gray-300">
                    <span className="text-blue-400 mr-3">✓</span>
                    <span>Attribution pixel integration</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 bg-[#0A1628] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-purple-500/5"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-blue-400 text-sm font-semibold mb-4 tracking-wide uppercase">
              THE SYSTEM
            </p>
            <h2 className="text-5xl font-bold text-white mb-4">
              From Monitoring to Market Domination
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Fully autonomous. Always learning. Endlessly vigilant.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center relative"
            >
              <div className="mb-6 mx-auto w-48 h-48 rounded-full overflow-hidden border-4 border-blue-500/30 shadow-xl shadow-blue-500/20">
                <Image
                  src="/images/generated_1769813010248_1.jpg"
                  alt="Continuous Monitoring"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-20 -right-4 bg-blue-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                01
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Continuous Monitoring</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">
                Our AI agents never sleep. They track competitor creatives, media placements, app store changes, pricing shifts, and emerging channel activity across hundreds of sources.
              </p>
              <p className="text-xs text-blue-400">
                Monitors: Meta, Google, TikTok, CTV networks, App stores, SEO rankings
              </p>
            </motion.div>

            {/* Step 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center relative"
            >
              <div className="mb-6 mx-auto w-48 h-48 rounded-full overflow-hidden border-4 border-blue-500/30 shadow-xl shadow-blue-500/20">
                <Image
                  src="/images/generated_1769813040452_1.jpg"
                  alt="Intelligent Analysis"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-20 -right-4 bg-blue-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                02
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Intelligent Analysis</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">
                Not just data collection—intelligent pattern recognition. Blind Spot identifies market opportunities, competitive threats, and strategic gaps before your competitors even notice them.
              </p>
              <p className="text-xs text-blue-400">
                Detects: Budget shifts, creative strategy changes, new channel tests
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center relative"
            >
              <div className="mb-6 mx-auto w-48 h-48 rounded-full overflow-hidden border-4 border-blue-500/30 shadow-xl shadow-blue-500/20">
                <Image
                  src="/images/generated_1769813076455_1.jpg"
                  alt="Bespoke Playbooks"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-20 -right-4 bg-blue-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                03
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Bespoke Playbooks</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">
                Within hours of detecting a market shift, you receive a custom strategic playbook—not generic advice, but specific actions calibrated to your brand, budget, and category position.
              </p>
              <p className="text-xs text-blue-400">
                Delivers: Channel strategies, budget allocation, creative direction
              </p>
            </motion.div>

            {/* Step 4 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center relative"
            >
              <div className="mb-6 mx-auto w-48 h-48 rounded-full overflow-hidden border-4 border-blue-500/30 shadow-xl shadow-blue-500/20">
                <Image
                  src="/images/generated_1769813108486_1.jpg"
                  alt="Execution Optional"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-20 -right-4 bg-blue-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                04
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Execution (Optional)</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">
                Need us to run the play? Our media team executes on CTV and emerging channels with full transparency. You get the intelligence either way—execution is only when you need it.
              </p>
              <p className="text-xs text-blue-400">
                Manages: CTV campaigns, emerging inventory, attribution tracking
              </p>
            </motion.div>
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-8 bg-[#1A2332]/50 backdrop-blur-sm border border-blue-500/20 rounded-full px-8 py-4">
              <div>
                <p className="text-3xl font-bold text-blue-400">24/7</p>
                <p className="text-sm text-gray-400">Monitoring</p>
              </div>
              <div className="w-px h-12 bg-blue-500/30"></div>
              <div>
                <p className="text-3xl font-bold text-blue-400">&lt;4 Hour</p>
                <p className="text-sm text-gray-400">Playbook Delivery</p>
              </div>
              <div className="w-px h-12 bg-blue-500/30"></div>
              <div>
                <p className="text-3xl font-bold text-blue-400">100%</p>
                <p className="text-sm text-gray-400">Transparent Pricing</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Capabilities Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#1A2332] to-[#0A1628]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-blue-400 text-sm font-semibold mb-4 tracking-wide uppercase">
              CAPABILITIES
            </p>
            <h2 className="text-5xl font-bold text-white mb-4">
              Intelligence That Gives You an Unfair Advantage
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Every feature designed to close the gap between you and category leaders.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Capability 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-[#1A2332]/60 backdrop-blur-sm border border-blue-500/20 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all hover:transform hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden">
                <Image
                  src="/images/generated_1769813150724_1.jpg"
                  alt="Competitor Creative Tracker"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">Competitor Creative Tracker</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  See every ad your competitors are running across Meta, TikTok, Google, and emerging platforms. Track creative testing patterns, messaging shifts, and seasonal strategies.
                </p>
              </div>
            </motion.div>

            {/* Capability 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[#1A2332]/60 backdrop-blur-sm border border-blue-500/20 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all hover:transform hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden">
                <Image
                  src="/images/generated_1769813176257_1.jpg"
                  alt="Media Spend Intelligence"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">Media Spend Intelligence</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Understand where competitors are investing. Detect budget shifts, new channel experiments, and seasonal spend patterns before they're publicly announced.
                </p>
              </div>
            </motion.div>

            {/* Capability 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-[#1A2332]/60 backdrop-blur-sm border border-blue-500/20 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all hover:transform hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden">
                <Image
                  src="/images/generated_1769813216224_1.jpg"
                  alt="App Store Positioning Alerts"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">App Store Positioning Alerts</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Monitor competitor app store optimization moves—keyword changes, screenshot updates, description pivots. Get alerted when they make positioning changes.
                </p>
              </div>
            </motion.div>

            {/* Capability 4 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-[#1A2332]/60 backdrop-blur-sm border border-blue-500/20 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all hover:transform hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden">
                <Image
                  src="/images/generated_1769813240821_1.jpg"
                  alt="Emerging Channel Radar"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">Emerging Channel Radar</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Be first to market on new platforms. Blind Spot identifies when competitors test emerging channels and evaluates whether you should follow or lead.
                </p>
              </div>
            </motion.div>

            {/* Capability 5 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-[#1A2332]/60 backdrop-blur-sm border border-blue-500/20 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all hover:transform hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden">
                <Image
                  src="/images/generated_1769813296472_1.jpg"
                  alt="Strategic Playbook Generator"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">Strategic Playbook Generator</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Every alert comes with action. Our AI generates category-specific, budget-aware strategic recommendations—not generic insights, but bespoke battle plans.
                </p>
              </div>
            </motion.div>

            {/* Capability 6 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-[#1A2332]/60 backdrop-blur-sm border border-blue-500/20 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all hover:transform hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden">
                <Image
                  src="/images/generated_1769813326401_1.jpg"
                  alt="CTV Attribution Pixel"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">CTV Attribution Pixel</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Our proprietary pixel tracks CTV exposure to web conversions—attribution data no competitor has. Turn TV from a brand play into a performance channel.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Results/Proof Section */}
      <section className="py-20 px-6 bg-[#0A1628] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(59,130,246,0.15)_0%,_transparent_70%)]"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-blue-400 text-sm font-semibold mb-4 tracking-wide uppercase">
              THE EDGE
            </p>
            <h2 className="text-5xl font-bold text-white mb-4">
              Built to Make You #1
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Stats */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="bg-gradient-to-r from-blue-500/10 to-transparent border-l-4 border-blue-500 p-6 rounded-r-xl">
                <p className="text-6xl font-bold text-blue-400 mb-2">24/7</p>
                <p className="text-lg text-gray-300 font-semibold mb-1">Autonomous Monitoring</p>
                <p className="text-sm text-gray-400">Never miss a competitive move</p>
              </div>

              <div className="bg-gradient-to-r from-blue-500/10 to-transparent border-l-4 border-blue-500 p-6 rounded-r-xl">
                <p className="text-6xl font-bold text-blue-400 mb-2">&lt;4 Hours</p>
                <p className="text-lg text-gray-300 font-semibold mb-1">From Alert to Playbook</p>
                <p className="text-sm text-gray-400">Act while competitors are still planning</p>
              </div>

              <div className="bg-gradient-to-r from-blue-500/10 to-transparent border-l-4 border-blue-500 p-6 rounded-r-xl">
                <p className="text-6xl font-bold text-blue-400 mb-2">100%</p>
                <p className="text-lg text-gray-300 font-semibold mb-1">Transparent Economics</p>
                <p className="text-sm text-gray-400">Pay for intelligence. Execute when needed.</p>
              </div>

              <div className="bg-gradient-to-r from-blue-500/10 to-transparent border-l-4 border-blue-500 p-6 rounded-r-xl">
                <p className="text-6xl font-bold text-blue-400 mb-2">$0</p>
                <p className="text-lg text-gray-300 font-semibold mb-1">Cash Burn Promise</p>
                <p className="text-sm text-gray-400">We eat our own dog food—every tool powers our ops first</p>
              </div>
            </motion.div>

            {/* Right: Visual + Quote */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-8 rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/generated_1769813349372_1.jpg"
                  alt="Level Playing Field"
                  width={700}
                  height={400}
                  className="w-full h-auto"
                />
              </div>

              <div className="bg-[#1A2332]/60 backdrop-blur-sm border border-blue-500/20 rounded-xl p-8">
                <p className="text-3xl font-bold text-white mb-4">
                  &ldquo;Bespoke is now scalable.&rdquo;
                </p>
                <p className="text-gray-300 leading-relaxed mb-4">
                  What used to require a 20-person competitive intelligence team at Fortune 500 companies is now available to any growth-stage brand. Blind Spot aggregates the best AI solutions—research, analysis, strategic thinking—into a single autonomous platform.
                </p>
                <p className="text-blue-400 text-sm">— FeedMob 2.0 Core Belief</p>
              </div>
            </motion.div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-400 mb-4">Used by growth-stage brands in:</p>
            <div className="flex flex-wrap justify-center gap-6 text-gray-500">
              <span>E-commerce</span>
              <span>•</span>
              <span>Mobile Apps</span>
              <span>•</span>
              <span>DTC Brands</span>
              <span>•</span>
              <span>SaaS</span>
              <span>•</span>
              <span>Gaming</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-20 px-6 bg-gradient-to-br from-[#1A2332] via-blue-900/20 to-purple-900/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-5xl lg:text-6xl font-bold text-white mb-4">
              Ready to Guarantee Your Win?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              See what you're missing. Book a demo and we'll show you your category's blind spots—for free.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-[#1A2332]/80 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-8 shadow-2xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-[#0A1628] border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-[#0A1628] border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      placeholder="Acme Inc."
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-[#0A1628] border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      placeholder="john@acme.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-2">
                      Your Category/Vertical
                    </label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-[#0A1628] border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    >
                      <option value="">Select category</option>
                      <option value="ecommerce">E-commerce</option>
                      <option value="mobile-app">Mobile App</option>
                      <option value="dtc">DTC Brand</option>
                      <option value="saas">SaaS</option>
                      <option value="gaming">Gaming</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="competitor" className="block text-sm font-medium text-gray-300 mb-2">
                      Biggest Competitor <span className="text-gray-500">(Who are you chasing?)</span>
                    </label>
                    <input
                      type="text"
                      id="competitor"
                      name="competitor"
                      value={formData.competitor}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-[#0A1628] border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      placeholder="Competitor name"
                    />
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-gray-300 mb-2">
                      Current Monthly Marketing Budget
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-[#0A1628] border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    >
                      <option value="">Select budget range</option>
                      <option value="<50k">&lt;$50k</option>
                      <option value="50k-250k">$50k-$250k</option>
                      <option value="250k-1m">$250k-$1M</option>
                      <option value="1m+">$1M+</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold text-lg rounded-lg hover:from-blue-500 hover:to-blue-400 transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50"
                  >
                    Show Me My Blind Spots
                  </button>

                  <p className="text-center text-sm text-gray-400">
                    We'll deliver a custom competitive intelligence report within 48 hours
                  </p>
                </form>
              </div>
            </motion.div>

            {/* Right: Visual + Trust Elements */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-8 rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/generated_1769813380705_1.jpg"
                  alt="Blind Spots Illuminated"
                  width={600}
                  height={450}
                  className="w-full h-auto"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-300">
                  <span className="text-green-400 text-xl">✓</span>
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <span className="text-green-400 text-xl">✓</span>
                  <span>Custom report in 48 hours</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <span className="text-green-400 text-xl">✓</span>
                  <span>See exactly what you're missing</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A1628] border-t border-blue-500/10 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <p className="text-xl font-bold text-white">Blind Spot <span className="text-gray-500">by FeedMob 2.0</span></p>
          </div>
          <div className="text-center">
            <p className="text-gray-400 text-sm">AI that guarantees you win. Human insight that keeps you there.</p>
          </div>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-blue-400 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
