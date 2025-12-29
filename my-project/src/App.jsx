import React, { useState } from "react";
import {
  CheckCircle,
  Users,
  BarChart3,
  Zap,
  ArrowRight,
  Play,
} from "lucide-react";

export default function LandingPage() {
  const [activePlan, setActivePlan] = useState("pro");

  const features = [
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Task Management",
      description:
        "Organize and prioritize tasks with intuitive boards, lists, and timelines.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Team Collaboration",
      description:
        "Work together seamlessly with real-time updates and shared workspaces.",
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Progress Tracking",
      description:
        "Visualize progress with detailed analytics and custom reports.",
    },
  ];

  const plans = [
    {
      name: "Free",
      price: "0 ₦",
      features: [
        "5 Projects",
        "Limited Tasks",
        "Basic Analytics",
        "3 team invites",
        "Email Support",
      ],
    },
    {
      name: "Pro",
      price: "₦5,000",
      features: [
        "Unlimited Projects",
        "Unlimited Tasks",
        "50 Team Invites",
        "Advanced Analytics",
        "Priority Support",
        "Email notifications",
        ,
      ],
    },
    {
      name: "Team",
      price: "₦15,000",
      features: [
        "Everything in Pro",
        "Role management",
        "Unlimited Team Invites",
        "Advanced permissions",
        "Audit logs",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-blue-500" />
            <span className="text-2xl font-bold">AMIRA</span>
          </div>
          <div className="hidden md:flex gap-8 items-center">
            <a
              href="#features"
              className="hover:text-blue-400 transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="hover:text-blue-400 transition-colors"
            >
              Pricing
            </a>
            <a href="#demo" className="hover:text-blue-400 transition-colors">
              Demo
            </a>
            <button className="px-4 py-2 text-slate-300 hover:text-white transition-colors">
              Login
            </button>
            <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-all">
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Manage Tasks. Track Progress.
            <br />
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Scale Faster.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto">
            AMIRA helps teams plan, collaborate, and deliver work efficiently —
            all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold text-lg flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg shadow-blue-500/30">
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 border-2 border-slate-600 hover:border-blue-500 rounded-xl font-semibold text-lg flex items-center gap-2 transition-all">
              <Play className="w-5 h-5" /> View Demo
            </button>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything You Need
            </h2>
            <p className="text-xl text-slate-400">
              Powerful features to help your team succeed
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-blue-500 transition-all transform hover:scale-105 hover:shadow-xl"
              >
                <div className="text-blue-500 mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 text-lg">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 px-6 bg-slate-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Intuitive Dashboard
            </h2>
            <p className="text-xl text-slate-400">Get insights at a glance</p>
          </div>
          <div className="bg-slate-800 rounded-3xl border border-slate-700 p-8 shadow-2xl">
            <div className="bg-slate-900 rounded-2xl p-6">
              {/* Dashboard Mock */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {["Total Tasks", "Completed", "Projects", "Team"].map(
                  (stat, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-800 p-4 rounded-xl border border-slate-700"
                    >
                      <p className="text-slate-400 text-sm mb-1">{stat}</p>
                      <p className="text-3xl font-bold text-blue-400">
                        {[156, 98, 12, 24][idx]}
                      </p>
                    </div>
                  )
                )}
              </div>
              <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 h-64 flex items-center justify-center">
                <BarChart3 className="w-24 h-24 text-slate-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-slate-400">
              Choose the plan that works for you
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border transition-all transform hover:scale-105 ${
                  plan.name === "Pro"
                    ? "border-blue-500 shadow-xl shadow-blue-500/20 scale-105"
                    : "border-slate-700"
                }`}
              >
                {plan.name === "Pro" && (
                  <div className="bg-blue-500 text-white text-sm font-semibold px-3 py-1 rounded-full inline-block mb-4">
                    POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold">{plan.price}</span>
                  <span className="text-slate-400">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-slate-300"
                    >
                      <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-xl font-semibold transition-all ${
                    plan.name === "Pro"
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-slate-700 hover:bg-slate-600"
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of teams already using FlowTask
          </p>
          <button className="px-10 py-4 bg-white text-blue-600 hover:bg-slate-100 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-xl">
            Start Free Trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center text-slate-400">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-6 h-6 text-blue-500" />
            <span className="text-xl font-bold text-white">AMIRA</span>
          </div>
          <p>&copy; 2026 AMIRA. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
