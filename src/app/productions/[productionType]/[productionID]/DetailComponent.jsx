function DetailComponent({ title, detail }) {
    let detailAdjusted = detail;
    if (detailAdjusted instanceof Object && !(detailAdjusted instanceof Array)) detailAdjusted = [detailAdjusted]
    const detailToShow = detailAdjusted === true || detailAdjusted === false ?
                                            (detailAdjusted === true ? 'YES' : 'NO') :
                                            detailAdjusted instanceof Array ?
                                            (detailAdjusted.map(det => det.name)).join(', ') :
                                            detailAdjusted
    const isURL = typeof detailToShow === 'string' && detailToShow.startsWith('http')
    const Tag = isURL ? 'a' : 'div'
    const linkProps = isURL ? { href: detailToShow, target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <>
    {
        detailToShow ?
        <Tag
              {...linkProps}
              className="group rounded-lg bg-[rgb(24,24,27)] px-5 py-4 transition-all border border-[rgb(24,24,27)] hover:border-[rgb(236,72,153)] hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30 break-words"
            >
              <h2 className={`mb-3 text-2xl font-semibold`}>
                {title}{' '}
              </h2>
              <p className={`mx-auto sm:m-0 max-w-[30ch] text-sm opacity-50`}>
                {isURL ? 'Visit website' : detailToShow}
              </p>
        </Tag> :
        null
        }
    </>
  )
}

export default DetailComponent