import DownloadButton from "./DownloadButton";

export default function SectionHead({ rq, title, files }) {
  return (
    <div className="section-head">
      <div>
        {rq && <p className="rq">{rq}</p>}
        <h2>{title}</h2>
      </div>
      {files && <DownloadButton files={files} />}
    </div>
  );
}
