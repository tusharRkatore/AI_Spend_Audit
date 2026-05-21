'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { leadFormSchema, LeadFormInput } from '@/lib/form-schema';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Mail, Loader } from 'lucide-react';

interface LeadCaptureFormProps {
  auditId?: string;
  onSuccess?: () => void;
}

export function LeadCaptureForm({
  auditId,
  onSuccess,
}: LeadCaptureFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormInput>({
    resolver: zodResolver(leadFormSchema),
  });

  const onSubmit = async (data: LeadFormInput) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          auditId,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        onSuccess?.();
      } else {
        alert('Error saving lead. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error submitting form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <div className="text-4xl mb-4">✓</div>
        <h3 className="text-xl font-bold text-foreground mb-2">
          Thanks for your interest!
        </h3>
        <p className="text-foreground/70">
          Check your email for your detailed audit summary.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card className="glass p-6 sm:p-8 rounded-xl border border-white/10">
        <h3 className="text-2xl font-bold text-foreground mb-6">
          Get AI-Generated Insights
        </h3>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Email Address
            </label>
            <input
              type="email"
              {...register('email')}
              placeholder="your@email.com"
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-foreground focus:outline-none focus:border-white/20 focus:ring-2 focus:ring-green-500/20"
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Company */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Company (Optional)
            </label>
            <input
              type="text"
              {...register('company')}
              placeholder="Your Company"
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-foreground focus:outline-none focus:border-white/20 focus:ring-2 focus:ring-green-500/20"
            />
          </div>

          {/* Role */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Role (Optional)
            </label>
            <select
              {...register('role')}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-foreground focus:outline-none focus:border-white/20 focus:ring-2 focus:ring-green-500/20"
            >
              <option value="">Select your role...</option>
              <option value="cfo">CFO / Finance Lead</option>
              <option value="cto">CTO / Technical Lead</option>
              <option value="manager">Manager / Team Lead</option>
              <option value="founder">Founder / CEO</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Team Size */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Team Size (Optional)
            </label>
            <select
              {...register('teamSize')}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-foreground focus:outline-none focus:border-white/20 focus:ring-2 focus:ring-green-500/20"
            >
              <option value="">Select team size...</option>
              <option value="1">1-5 people</option>
              <option value="10">6-20 people</option>
              <option value="50">21-50 people</option>
              <option value="100">51-100 people</option>
              <option value="500">100+ people</option>
            </select>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-green-400 to-green-500 hover:from-green-600 hover:to-green-600 text-white border-0 font-semibold h-11 flex items-center justify-center gap-2 mt-6"
          >
            {isSubmitting ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Mail className="w-4 h-4" />
                Send Me My Summary
              </>
            )}
          </Button>

          <p className="text-xs text-foreground/50 text-center">
            We&apos;ll never spam you. Privacy policy applies.
          </p>
        </form>
      </Card>
    </motion.div>
  );
}
