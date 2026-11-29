import { Link, Outlet } from "react-router-dom";
import { useRememberPage } from "./lastPage";
import { setViewMode, useViewMode } from "./viewMode";

function Layout() {
  useRememberPage();
  const viewMode = useViewMode();
  return (
    <>
      <header>
        <table>
          <tbody>
            <tr>
              <td>
                <Link to="/">
                  <img src="/images/AGlogo.PNG" alt="Abstruse Goose" />
                </Link>
              </td>
              <td></td>
            </tr>
          </tbody>
        </table>

        <div id="menu_top"></div>
      </header>

      <section>
        <Outlet />
      </section>

      <footer>
        <nav>
          <Link to="/">HOME</Link>
          <span className="sep">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
          <Link to="/archive">ARCHIVE</Link>
          <span className="sep">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
          <Link to="/feedthegoose">FEED THE GOOSE</Link>
          <span className="sep">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
          <a href="https://github.com/pierd/abstrusegoose/issues/new" target="_blank">REPORT AN ISSUE</a>
          <span className="sep">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
          <Link to="/search">SEARCH</Link>
        </nav>

        <div id="melikes">
          <p>
            <b>melikes</b>
          </p>
          <a href="https://brownsharpie.courtneygibbons.org">Brown Sharpie</a>
          <span className="sep">&nbsp;&nbsp;</span>
          <a href="https://www.explosm.net/comics/new">Cy&H</a><span className="sep">&nbsp;&nbsp;</span>
          <a href="https://www.exocomics.com">EXTRAORDINARY</a><span className="sep">&nbsp;&nbsp;</span>
          <a href="https://pbfcomics.com">PBF</a><span className="sep">&nbsp;&nbsp;</span>
          <a href="https://web.archive.org/web/*/popstrip.com">popstrip</a><span className="sep">&nbsp;&nbsp;</span>
          <a href="https://web.archive.org/web/*/spikedmath.com">spiked math</a><span className="sep">&nbsp;&nbsp;</span>
          <a href="https://www.xkcd.com">xkcd</a>
        </div>

        <div className="creativecommons">
          <a
            rel="license"
            href="https://creativecommons.org/licenses/by-nc/3.0/us/"
          >
            <img
              alt="Creative Commons License"
              style={{ borderWidth: 0 }}
              src="/images/somerights20.png"
            />
          </a>
          &nbsp;
          <img src="/images/designation.PNG" alt="" />
          <br />
          This work is licensed under a{" "}
          <a
            rel="license"
            href="https://creativecommons.org/licenses/by-nc/3.0/us/"
          >
            Creative Commons Attribution-Noncommercial 3.0 United States License
          </a>
          .
        </div>

        <div className="credit">
          <p>
            <br />A webcomic......... that is all.
          </p>
        </div>

        <div className="privacy">
          <p>
            <Link to="/about">about</Link>
            <span className="sep">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
            <Link to="/faq">faq</Link>
            <span className="sep">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
            <Link to="/about-this-mirror">about this mirror</Link>
            <span className="sep">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
            <Link to="/offline">offline reading</Link>
            <span className="sep">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
            <button
              type="button"
              className="link-button"
              onClick={() =>
                setViewMode(viewMode === "mobile" ? "original" : "mobile")
              }
            >
              {viewMode === "mobile" ? "original version" : "mobile version"}
            </button>
          </p>
        </div>
      </footer>
    </>
  );
}

export default Layout;
