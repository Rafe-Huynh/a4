import React from 'react'

const ArtistRow = ({ artist, index }) => {
  const { name, bio, type, nat, gender, wiki, url } = artist

  const wikiUrl = wiki ? `https://www.wikidata.org/wiki/${wiki}` : null
  const momaUrl = url ? `https://${url}` : null

  const genderClass =
    gender === 'Female' ? 'gender-female' : gender === 'Male' ? 'gender-male' : 'gender-unknown'

  return (
    <article className={`artist-row ${index % 2 === 0 ? '' : 'artist-row-alt'}`}>
      <span className='col-index'>{index + 1}</span>

      <div className='col-name'>
        <span className='artist-name'>{name}</span>
        {bio && <span className='artist-bio'>{bio}</span>}
      </div>

      <span className='col-type'>{type === 'Individual' ? 'Person' : 'Institution'}</span>

      <span className='col-nat'>{nat || '—'}</span>

      <span className={`col-gender ${genderClass}`}>{gender || '—'}</span>

      <div className='col-links'>
        {wikiUrl && (
          <a href={wikiUrl} target='_blank' rel='noopener noreferrer' className='link-badge link-wiki'>
            Wiki
          </a>
        )}
        {momaUrl && (
          <a href={momaUrl} target='_blank' rel='noopener noreferrer' className='link-badge link-moma'>
            MoMA ↗
          </a>
        )}
      </div>
    </article>
  )
}

export default ArtistRow