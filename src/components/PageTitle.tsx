import type {
  QuartzComponent,
  QuartzComponentProps,
  QuartzComponentConstructor,
} from "@quartz-community/types";
import { classNames } from "../util/lang";
import { pathToRoot } from "../util/path";
import { i18n } from "../i18n";

type PageTitleOptions = {
  imageUrl?: string;
}

export default ((opts?: PageTitleOptions) => {

  const PageTitle: QuartzComponent = ({ fileData, cfg, displayClass }: QuartzComponentProps) => {
    const locale = cfg?.locale ?? "en-US";
    const title = cfg?.pageTitle ?? i18n(locale).propertyDefaults.title;
    const baseDir = pathToRoot(fileData.slug as string);
    const imageUrl = opts?.imageUrl ?? "/static/icon.png";
    return (
      <h2 class={classNames(displayClass, "page-title")}>
        <a href={baseDir} class="page-title-link">
          {imageUrl && <img src={imageUrl} alt={title} class="page-title-image" />}
          {!imageUrl && "No url"}
        </a>
      </h2>
    );
  };

  PageTitle.css = `
  .page-title {
    font-size: 3.75rem;
    margin: 0;
    font-family: var(--titleFont);
  }
  `;

  return PageTitle
}) satisfies QuartzComponentConstructor<PageTitleOptions>;
