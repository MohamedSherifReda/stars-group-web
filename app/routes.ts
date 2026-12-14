import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('pages/index.tsx'),
  route('/auth/login', 'pages/auth/login.tsx'),
  route('/auth/forgot-password', 'pages/auth/forgot-password.tsx'),
  route('/auth/accept-invite', 'pages/auth/accept-invite.tsx'),
  route('/dashboard', 'pages/dashboard.tsx'),
  route('/users', 'pages/users.tsx'),
  route('/admins', 'pages/admins.tsx'),
  route('/brands', 'pages/brands.tsx'),
  route('/banners', 'pages/banners.tsx'),
  route('/notifications', 'pages/notifications.tsx'),
  route('/privacy-policy', 'pages/privacy-policy.tsx'),
  route('/terms-and-conditions', 'pages/terms-conditions.tsx'),
  route('/data-deletion', 'pages/data-deletion.tsx'),
  route('/contact-us', 'pages/contact-us.tsx'),
  route('/settings', 'pages/settings.tsx'),
  route('/user-feedback', 'pages/user-feedback.tsx'),
  route('/onboarding-images', 'pages/onboarding-images.tsx'),
] satisfies RouteConfig;
