import "./ShowDetails.css";
import TitleIcon from "../../../../components/icons/TitleIcon";
import ShowTypeIcon from "../../../../components/icons/ShowTypeIcon";
import StatusIcon from "../../../../components/icons/StatusIcon";
import ReleasePeriodIcon from "../../../../components/icons/ReleasePeriodIcon";
import EpisodesIcon from "../../../../components/icons/EpisodesIcon";
import AiredOnIcon from "../../../../components/icons/AiredOnIcon";
import DirectorIcon from "../../../../components/icons/DirectorIcon";
// import CastIcon from "../../../../components/icons/CastIcon";
import UpdatedOnIcon from "../../../../components/icons/UpdatedOnIcon";
import DetailsIcon from "../../../../components/icons/DetailsIcon";
import LanguageIcon from "../../../../components/icons/LanguageIcon";

function ShowDetails({ currentData }) {
  const {
    showName,
    showType,
    releaseDate,
    totalEpisodes,
    nativeLanguage,
    watchedLanguage,
    director,
    updatedOn,
    updatedDetails,
  } = currentData;
  const type =
    showType === "Mini Drama"
      ? "Mini Series"
      : showType === "Drama"
        ? "Standard Series"
        : "No Details Available";
  const directors = director.join(", ");
  return (
    <section className="show-details drama-details-section">
      <h2 className="drama-details-heading">Details</h2>
      <article>
        <div className="detail">
          <div className="detail__lt">
            <TitleIcon />
            <span>Title</span>
          </div>
          <div className="detail__rt">{showName}</div>
        </div>
        <div className="detail">
          <div className="detail__lt">
            <ShowTypeIcon />
            <span>Type</span>
          </div>
          <div className="detail__rt">{type}</div>
        </div>
        <div className="detail">
          <div className="detail__lt">
            <StatusIcon />
            <span>Status</span>
          </div>
          <div className="detail__rt">Completed</div>
        </div>
        <div className="detail">
          <div className="detail__lt">
            <ReleasePeriodIcon />
            <span>Release Period</span>
          </div>
          <div className="detail__rt">{releaseDate}</div>
        </div>
        <div className="detail">
          <div className="detail__lt">
            <EpisodesIcon />
            <span>Episodes</span>
          </div>
          <div className="detail__rt">{totalEpisodes}</div>
        </div>
        <div className="detail">
          <div className="detail__lt">
            <LanguageIcon />
            <span>Native Language</span>
          </div>
          <div className="detail__rt">{nativeLanguage}</div>
        </div>
        <div className="detail">
          <div className="detail__lt">
            <LanguageIcon />
            <span>Watched Language</span>
          </div>
          <div className="detail__rt">{watchedLanguage}</div>
        </div>
        <div className="detail">
          <div className="detail__lt">
            <DirectorIcon />
            <span>Director</span>
          </div>
          <div className="detail__rt">{directors}</div>
        </div>
        {/* <div className="detail">
          <div className="detail__lt">
            <CastIcon />
            <span>Main Cast</span>
          </div>
          <div className="detail__rt">
            Kim Go Eun, Choi Daniel, Cho Hye Jung, Mi Ram, Kim Jae Won, Jeon
            Seok Ho
          </div>
        </div> */}
        <div className="detail">
          <div className="detail__lt">
            <UpdatedOnIcon />
            <span>Updated On</span>
          </div>
          <div className="detail__rt">{updatedOn}</div>
        </div>
        <div className="detail">
          <div className="detail__lt">
            <DetailsIcon />
            <span>Updated Detail</span>
          </div>
          <div className="detail__rt">{updatedDetails}</div>
        </div>
      </article>
    </section>
  );
}

export default ShowDetails;
