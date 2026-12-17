// 記事の読み進み具合を示す画面上端のバー（見た目と動きは content.css の .readingProgress）
// 記事（.markdown）と同じ親（#maincard）の中、記事の後ろに置く
// 読み上げでは意味を持たないため、支援技術からは隠す
const ReadingProgress = () => <div className="readingProgress" aria-hidden="true" />;

export default ReadingProgress;
