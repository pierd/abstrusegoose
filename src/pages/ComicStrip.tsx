import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { currentId, firstId, getStrip, type Strip } from "../strips";
import { useViewMode } from "../viewMode";


function Navigation({ strip }: { strip: Strip }) {
  return (
    <p className="strip-nav">
      {strip.previous_id !== null ? (
        <Link to={`/${firstId}`}>&laquo;&laquo; First</Link>
      ) : (
        <>&laquo;&laquo; First</>
      )}
      <span className="sep">&nbsp;&nbsp;&nbsp;&nbsp;</span>
      {strip.previous_id !== null ? (
        <Link to={`/${strip.previous_id}`}>&laquo; Previous</Link>
      ) : (
        <>&laquo; Previous</>
      )}
      <span className="sep">&nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;</span>
      <Link to="/random">Random</Link>
      <span className="sep">&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;</span>
      {strip.next_id !== null ? (
        <Link to={`/${strip.next_id}`}>Next &raquo;</Link>
      ) : (
        <>Next &raquo;</>
      )}
      <span className="sep">&nbsp;&nbsp;&nbsp;&nbsp;</span>
      <Link to="/">Current &raquo;&raquo;</Link>
    </p>
  );
}

// Opens the native share sheet where there is one (iOS, Android, Safari),
// otherwise copies the strip's link.
function ShareButton({ id, title }: { id: string; title: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const t = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(t);
  }, [status]);

  // Link to the strip itself, even when it's shown as the home page.
  const url = `${window.location.origin}/${id}`;

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title: `Abstruse Goose | ${title}`, url });
        return;
      } catch (e) {
        // Closing the share sheet isn't an error.
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const label =
    status === "copied"
      ? "Link copied"
      : status === "failed"
        ? "Couldn\u2019t copy the link"
        : "Share";

  return (
    <>
      <button
        type="button"
        className="link-button share-button"
        onClick={share}
        title={label}
        aria-label={label}
      >
        {status === "copied" ? <CheckIcon /> : <ShareIcon />}
      </button>
      {status !== "idle" && (
        <span className="share-status" role="status">
          {label}
        </span>
      )}
    </>
  );
}

// Box with an arrow out of it, the share symbol iOS and macOS use.
function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
      <path
        d="M12 3v12M7.5 7.5 12 3l4.5 4.5M8 11H6v10h12V11h-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
      <path
        d="M5 12.5 10 17.5 19 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ComicStrip() {
  const params = useParams();
  const viewMode = useViewMode();
  const splat = params["*"];
  const id = splat && splat.length > 0 ? splat : currentId;

  const strip = getStrip(id);

  if (!strip) {
    return (
      <div id="pages_container">
        <title>Abstruse Goose | Not found</title>
        <h1 className="storytitle">Not found</h1>
        <p>No strip with id {id}.</p>
      </div>
    );
  }

  const stripTitle = strip.title ?? strip.image_alt ?? id;

  const image = strip.image_url ? (
    <img
      src={strip.image_url}
      alt={strip.image_alt ?? ""}
      width={strip.image_width ?? undefined}
      height={strip.image_height ?? undefined}
      title={strip.image_title ?? undefined}
    />
  ) : strip.iframe_url && !navigator.onLine ? (
    // Games / interactive comics aren't part of the offline download.
    <p>
      <em>This strip is interactive and isn&rsquo;t available offline.</em>
    </p>
  ) : strip.iframe_url ? (
    // Games have a fixed size; on narrow screens they scroll sideways.
    <div className="iframe-wrap">
      <iframe
        src={strip.iframe_url}
        width={strip.iframe_width ?? undefined}
        height={strip.iframe_height ?? undefined}
        title={stripTitle}
        scrolling="no"
        style={{ border: 0 }}
      />
    </div>
  ) : null;

  return (
    <div id="pages_container">
      <title>Abstruse Goose | {stripTitle}</title>
      <Navigation strip={strip} />
      <h1 className="storytitle">
        <Link to={`/${id}`}>{stripTitle}</Link>{" "}
        <ShareButton id={id} title={stripTitle} />
      </h1>
      <br />
      {strip.image_anchor ? (
        <a href={strip.image_anchor}>{image}</a>
      ) : (
        image
      )}
      {viewMode === "mobile" && strip.image_url && strip.image_title && (
        // The hover text can't be seen on touch screens, so show it.
        <p className="alt-text">{strip.image_title}</p>
      )}
      <div
        id="blog_text"
        dangerouslySetInnerHTML={{ __html: strip.blog_text }}
      />
      <Navigation strip={strip} />
    </div>
  );
}

export default ComicStrip;
