import { forwardRef } from "react";
import { Link as RouterLink, NavLink as RouterNavLink, type LinkProps, type NavLinkProps } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";

/** Drop-in Link/NavLink that keep internal paths in the current language (/es/…). */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ to, ...props }, ref) {
  const { path } = useLanguage();
  return <RouterLink ref={ref} to={typeof to === "string" ? path(to) : { ...to, pathname: to.pathname ? path(to.pathname) : to.pathname }} {...props} />;
});

export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(function NavLink({ to, ...props }, ref) {
  const { path } = useLanguage();
  return <RouterNavLink ref={ref} to={typeof to === "string" ? path(to) : { ...to, pathname: to.pathname ? path(to.pathname) : to.pathname }} {...props} />;
});
