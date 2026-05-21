'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { auditFormSchema, AuditFormInput } from '@/lib/form-schema';
import { PRICING_DATA, getToolPlans } from '@/lib/pricing';
import { storage } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Plus, Trash2, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface AuditFormProps {
  onComplete?: (data: any[]) => void;
}

export function AuditForm({ onComplete }: AuditFormProps) {
  const router = useRouter();
  const [tools, setTools] = useState<AuditFormInput[]>([]);
  const [selectedPlans, setSelectedPlans] = useState<Record<string, string>>({});

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<AuditFormInput>({
    resolver: zodResolver(auditFormSchema),
  });

  const selectedTool = watch('tool');
  const toolPlans = selectedTool ? getToolPlans(selectedTool) : [];

  const onSubmit = (data: AuditFormInput) => {
    const newTools = [...tools, data];
    setTools(newTools);
    storage.saveFormData(newTools);
    reset();
  };

  const removeItem = (index: number) => {
    const updatedTools = tools.filter((_, i) => i !== index);
    setTools(updatedTools);
    storage.saveFormData(updatedTools);
  };

  const handleComplete = async () => {
    if (tools.length === 0) {
      alert('Please add at least one AI tool to audit');
      return;
    }

    storage.saveFormData(tools);
    onComplete?.(tools);
    router.push('/results');
  };

  const toolOptions = Object.entries(PRICING_DATA).map(([id, tool]) => ({
    value: id,
    label: `${tool.logo} ${tool.name}`,
  }));

  const useCaseOptions = [
    { value: 'development', label: 'Software Development' },
    { value: 'content', label: 'Content Creation' },
    { value: 'research', label: 'Research & Analysis' },
    { value: 'customer-service', label: 'Customer Service' },
    { value: 'automation', label: 'Business Automation' },
    { value: 'other', label: 'Other' },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Form Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Add Your AI Tools</h1>
          <p className="text-foreground/70">
            Enter your current AI tool usage to get personalized recommendations
          </p>
        </div>

        {/* Added Tools Summary */}
        {tools.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {tools.map((tool, index) => {
              const toolData = PRICING_DATA[tool.tool];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass p-4 rounded-lg border border-white/10 flex justify-between items-start"
                >
                  <div>
                    <div className="text-lg font-semibold mb-1">
                      {toolData?.logo} {toolData?.name}
                    </div>
                    <div className="text-sm text-foreground/60">
                      <p>{tool.planType}</p>
                      <p>${tool.monthlySpend}/month</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(index)}
                    className="text-foreground/40 hover:text-red-400 transition-colors p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Add Tool Form */}
        <Card className="glass p-6 sm:p-8 rounded-xl border border-white/10 mb-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Tool Selection */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">
                Select AI Tool
              </label>
              <select
                {...register('tool')}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-foreground focus:outline-none focus:border-white/20 focus:ring-2 focus:ring-green-500/20"
              >
                <option value="">Choose a tool...</option>
                {toolOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.tool && (
                <p className="text-red-400 text-sm mt-1">{errors.tool.message}</p>
              )}
            </div>

            {/* Plan Selection */}
            {toolPlans.length > 0 && (
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Plan Type
                </label>
                <select
                  {...register('planType')}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-foreground focus:outline-none focus:border-white/20 focus:ring-2 focus:ring-green-500/20"
                >
                  <option value="">Choose a plan...</option>
                  {toolPlans.map((plan) => (
                    <option key={plan} value={plan}>
                      {plan}
                    </option>
                  ))}
                </select>
                {errors.planType && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.planType.message}
                  </p>
                )}
              </div>
            )}

            {/* Monthly Spend */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">
                Monthly Spend ($)
              </label>
              <input
                type="number"
                step="0.01"
                {...register('monthlySpend')}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-foreground focus:outline-none focus:border-white/20 focus:ring-2 focus:ring-green-500/20"
                placeholder="0.00"
              />
              {errors.monthlySpend && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.monthlySpend.message}
                </p>
              )}
            </div>

            {/* Seats & Team Size */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Number of Seats
                </label>
                <input
                  type="number"
                  {...register('seats')}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-foreground focus:outline-none focus:border-white/20 focus:ring-2 focus:ring-green-500/20"
                  placeholder="1"
                />
                {errors.seats && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.seats.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Team Size
                </label>
                <input
                  type="number"
                  {...register('teamSize')}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-foreground focus:outline-none focus:border-white/20 focus:ring-2 focus:ring-green-500/20"
                  placeholder="1"
                />
                {errors.teamSize && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.teamSize.message}
                  </p>
                )}
              </div>
            </div>

            {/* Use Case */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">
                Primary Use Case
              </label>
              <select
                {...register('useCase')}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-foreground focus:outline-none focus:border-white/20 focus:ring-2 focus:ring-green-500/20"
              >
                <option value="">Select a use case...</option>
                {useCaseOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.useCase && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.useCase.message}
                </p>
              )}
            </div>

            {/* Add Button */}
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-green-400 to-green-500 hover:from-green-600 hover:to-green-600 text-white border-0 font-semibold h-11 flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Tool
            </Button>
          </form>
        </Card>

        {/* Continue Button */}
        {tools.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Button
              onClick={handleComplete}
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 font-semibold h-12 flex items-center justify-center gap-2 text-lg"
            >
              Analyze My Spending
              <ArrowRight className="w-5 h-5" />
            </Button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
