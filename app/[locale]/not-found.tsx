import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <div>
      <h1 className="text-3xl font-medium tracking-tight">{t("title")}</h1>
      <Link href="/" className="mt-4 inline-block text-sm text-accent underline">
        {t("home")}
      </Link>
    </div>
  );
}
