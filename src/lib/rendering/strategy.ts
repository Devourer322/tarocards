/**
 * Карта режимов рендеринга App Router.
 * - SSG + CSR island: главная (SEO-HTML при сборке, интерактив без SSR страницы)
 * - CSR: личные маршруты (метаданные на сервере, UI только в браузере)
 * - layout: общая оболочка (AppShell) по-прежнему гидратируется на клиенте
 */
export const renderingStrategy = {
  staticMarketing: ["/"],
  clientOnlyApp: ["/profile", "/history", "/history/:id", "/my-readings"],
  serverMetadataOnly: true,
} as const;