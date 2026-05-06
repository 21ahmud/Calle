import {
	Toast,
	ToastClose,
	ToastDescription,
	ToastProvider,
	ToastTitle,
	ToastViewport,
} from '@/components/ui/toast';
import { useToast } from '@/components/ui/use-toast';
import { CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import React from 'react';

const getIcon = (variant) => {
	const iconClass = "h-5 w-5 flex-shrink-0";
	switch (variant) {
	case 'success':
		return <CheckCircle2 className={`${iconClass} text-emerald-600 dark:text-emerald-400`} />;
	case 'destructive':
		return <AlertCircle className={`${iconClass} text-red-600 dark:text-red-400`} />;
	case 'warning':
		return <AlertTriangle className={`${iconClass} text-amber-600 dark:text-amber-400`} />;
	case 'info':
		return <Info className={`${iconClass} text-blue-600 dark:text-blue-400`} />;
	default:
		return null;
	}
};

export function Toaster() {
	const { toasts } = useToast();

	return (
		<ToastProvider>
			{toasts.map(({ id, title, description, action, variant, ...props }) => {
				const icon = getIcon(variant);
				
				return (
					<Toast key={id} variant={variant} {...props}>
						<div className="flex items-start gap-3 flex-1">
							{icon && <div className="mt-0.5">{icon}</div>}
							<div className="grid gap-1 flex-1">
								{title && <ToastTitle>{title}</ToastTitle>}
								{description && (
									<ToastDescription>{description}</ToastDescription>
								)}
							</div>
						</div>
						{action}
						<ToastClose />
					</Toast>
				);
			})}
			<ToastViewport />
		</ToastProvider>
	);
}