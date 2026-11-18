import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Cta.module.css";

interface CTAProps {
  title: string;
  body: string;
  primaryLabel: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function CTA({
  title,
  body,
  primaryLabel,
  primaryTo = "/request",
  secondaryLabel,
  secondaryTo = "/contact",
}: CTAProps) {
  return (
    <div className={styles.wrap}>
      <div className="container">
        <Reveal>
          <div className={styles.card}>
            <div className={styles.content}>
              <h2 className={styles.title}>{title}</h2>
              <p className={styles.body}>{body}</p>
              <div className={styles.actions}>
                <Button
                  to={primaryTo}
                  variant="primary"
                  size="lg"
                  icon={<ArrowRightIcon size={18} className="flip-icon" />}
                >
                  {primaryLabel}
                </Button>
                {secondaryLabel && secondaryTo && (
                  <Button to={secondaryTo} variant="outline" size="lg">
                    {secondaryLabel}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}