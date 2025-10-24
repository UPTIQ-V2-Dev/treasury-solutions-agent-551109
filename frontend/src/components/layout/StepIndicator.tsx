import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

export interface Step {
    id: string;
    title: string;
    description?: string;
    status: 'completed' | 'current' | 'upcoming';
}

interface StepIndicatorProps {
    steps: Step[];
    className?: string;
}

export const StepIndicator = ({ steps, className }: StepIndicatorProps) => {
    return (
        <nav
            aria-label='Progress'
            className={cn('', className)}
        >
            <ol className='flex items-center space-x-5'>
                {steps.map((step, stepIdx) => (
                    <li
                        key={step.id}
                        className='flex items-center'
                    >
                        {stepIdx !== steps.length - 1 && (
                            <div
                                className={cn(
                                    'absolute top-4 -ml-px mt-0.5 h-4 w-0.5 sm:ml-4 lg:top-6',
                                    step.status === 'completed' ? 'bg-primary' : 'bg-muted-foreground/30'
                                )}
                                aria-hidden='true'
                            />
                        )}
                        <div className='group relative flex items-start'>
                            <span className='flex h-9 items-center'>
                                <span
                                    className={cn(
                                        'relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2',
                                        step.status === 'completed'
                                            ? 'border-primary bg-primary'
                                            : step.status === 'current'
                                              ? 'border-primary bg-background'
                                              : 'border-muted-foreground/30 bg-background'
                                    )}
                                >
                                    {step.status === 'completed' ? (
                                        <Check className='h-4 w-4 text-primary-foreground' />
                                    ) : step.status === 'current' ? (
                                        <span
                                            className='h-2.5 w-2.5 rounded-full bg-primary'
                                            aria-hidden='true'
                                        />
                                    ) : (
                                        <span
                                            className='h-2.5 w-2.5 rounded-full bg-transparent border border-muted-foreground/30'
                                            aria-hidden='true'
                                        />
                                    )}
                                </span>
                            </span>
                            <span className='ml-4 min-w-0 flex flex-col'>
                                <span
                                    className={cn(
                                        'text-sm font-medium',
                                        step.status === 'current'
                                            ? 'text-primary'
                                            : step.status === 'completed'
                                              ? 'text-foreground'
                                              : 'text-muted-foreground'
                                    )}
                                >
                                    {step.title}
                                </span>
                                {step.description && (
                                    <span className='text-xs text-muted-foreground'>{step.description}</span>
                                )}
                            </span>
                        </div>
                    </li>
                ))}
            </ol>
        </nav>
    );
};
