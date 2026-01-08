
import Link, { LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import { forwardRef, ReactNode } from "react";

interface NavLinkProps extends LinkProps {
  children: ReactNode;
  className?: string | ((active: boolean) => string);
  activeClassName?: string;
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ className, activeClassName, children, href, ...props }, ref) => {
    const pathname = usePathname();
    const isActive = pathname === href || pathname.startsWith(`${href}/`);
    
    const classNameResult = typeof className === 'function' ? className(isActive) : className;
    const finalClassName = isActive && activeClassName ? `${classNameResult} ${activeClassName}` : classNameResult;
    
    return (
      <Link ref={ref} href={href} className={finalClassName} {...props}>
        {children}
      </Link>
    );
  },
);

NavLink.displayName = "NavLink";

export { NavLink };
