import {
  Color,
  Loading,
  useFormattedMetricValue,
  useMetricField
} from '@modbros/dashboard-sdk'
import React, { useEffect, useRef, useState } from 'react'
import styled, { css, keyframes } from 'styled-components'

interface LinkItemProps {
  titleColor: Color
  titleFont: string | null
  titleFontSize: number | null
  titleTruncation: string
  descriptionColor: Color
  descriptionFont: string | null
  descriptionFontSize: number | null
  descriptionTruncation: string
  dateColor: Color
  dateFontSize: number | null
  dateFormat: string
  timeFormat: string
  showDivider: boolean
  dividerColor: Color
  dividerWidth: number
  itemGap: number | null
  isLast: boolean
  showDate: boolean
}

const runningText = keyframes`
  0% {
    transform: translate(0, 0);
    left: 100%;
  }
  100% {
    transform: translate(-100%, 0);
    left: 0;
  }
`

const StyledTitleContainer = styled.div<{
  $overflow: string
}>`
  position: relative;
  min-width: 0;
  flex: 1;

  ${({ $overflow }) => {
    if ($overflow === 'none') {
      return
    }

    return css`
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ${$overflow === 'ellipsis' ? 'ellipsis' : 'initial'};
    `
  }}
`

const StyledTitle = styled.span<{
  $overflow: string
}>`
  ${({ $overflow }) => {
    if ($overflow === 'running') {
      return css`
        display: inline-block;

        &.running {
          position: relative;
          animation: 5s ${runningText} linear infinite;
        }
      `
    }
  }}
`

const Title = (props: {
  title: string
  link: string
  titleColor: Color
  titleFont: string | null
  titleFontSize: number | null
  truncation: string
}) => {
  const { title, link, titleColor, titleFont, titleFontSize, truncation } =
    props

  const containerRef = useRef<HTMLDivElement | null>(null)
  const textRef = useRef<HTMLSpanElement | null>(null)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    const text = textRef.current

    if (!container || !text) {
      return
    }

    const observer = new ResizeObserver(() => {
      setRunning(container.clientWidth < text.clientWidth)
    })

    observer.observe(container)
    observer.observe(text)

    return () => {
      observer.disconnect()
    }
  }, [])

  const commonStyle = {
    color: titleColor.toRgbaCss(),
    fontFamily: titleFont ?? undefined,
    fontSize: titleFontSize ? `${titleFontSize}px` : undefined,
    fontWeight: 'bold' as const
  }

  const content = (
    <StyledTitle
      className={running ? 'running' : undefined}
      ref={textRef}
      $overflow={truncation}
      style={commonStyle}
    >
      {title}
    </StyledTitle>
  )

  return (
    <StyledTitleContainer $overflow={truncation} ref={containerRef}>
      {link ? (
        <a
          href={link}
          target='_blank'
          rel='noopener noreferrer'
          style={{
            textDecoration: 'none',
            cursor: 'pointer'
          }}
        >
          {content}
        </a>
      ) : (
        content
      )}
    </StyledTitleContainer>
  )
}

const LinkItem = (props: LinkItemProps) => {
  const {
    titleColor,
    titleFont,
    titleFontSize,
    titleTruncation,
    descriptionColor,
    descriptionFont,
    descriptionFontSize,
    descriptionTruncation,
    dateColor,
    dateFontSize,
    dateFormat,
    timeFormat,
    showDivider,
    dividerColor,
    dividerWidth,
    itemGap,
    isLast,
    showDate
  } = props

  const titleCv = useMetricField({ field: 'title_metric' })
  const linkCv = useMetricField({ field: 'link_metric' })
  const descriptionCv = useMetricField({ field: 'description_metric' })
  const dateCv = useMetricField({ field: 'date_metric' })

  const date = useFormattedMetricValue(dateCv, {
    timeFormat,
    dateFormat,
    dateTimeFormat: `${dateFormat} ${timeFormat}`.trim()
  })

  if (!titleCv) {
    return <Loading />
  }

  const title = titleCv.value?.value?.toString() ?? ''
  const link = linkCv?.value?.value?.toString() ?? ''
  const description = descriptionCv?.value?.value?.toString() ?? ''
  const gap = itemGap ?? 0

  return (
    <div
      style={{
        paddingBottom: isLast
          ? 0
          : `${showDivider ? Math.round(gap / 2) : gap}px`
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          gap: '8px'
        }}
      >
        <Title
          title={title}
          link={link}
          titleColor={titleColor}
          titleFont={titleFont}
          titleFontSize={titleFontSize}
          truncation={titleTruncation}
        />

        {date && showDate && (
          <span
            style={{
              color: dateColor.toRgbaCss(),
              fontSize: dateFontSize ? `${dateFontSize}px` : undefined,
              flexShrink: 0,
              whiteSpace: 'nowrap'
            }}
          >
            {date.value}
          </span>
        )}
      </div>

      {description && (
        <p
          style={{
            color: descriptionColor.toRgbaCss(),
            fontFamily: descriptionFont ?? undefined,
            fontSize: descriptionFontSize
              ? `${descriptionFontSize}px`
              : undefined,
            margin: '3px 0 0 0',
            overflow: descriptionTruncation === 'none' ? undefined : 'hidden',
            textOverflow:
              descriptionTruncation === 'ellipsis' ? 'ellipsis' : undefined,
            whiteSpace: descriptionTruncation === 'none' ? undefined : 'nowrap'
          }}
        >
          {description}
        </p>
      )}

      {showDivider && !isLast && (
        <hr
          style={{
            borderColor: dividerColor.toRgbaCss(),
            borderStyle: 'solid',
            borderWidth: `${dividerWidth}px 0 0 0`,
            margin: `${Math.round(gap / 2)}px 0 0 0`
          }}
        />
      )}
    </div>
  )
}
export default LinkItem
