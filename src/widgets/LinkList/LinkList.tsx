import React, { FunctionComponent } from 'react'
import {
  MissingConfigPlaceholder,
  Repeater,
  useCheckboxField,
  useColorField,
  useFontField,
  useNumberField,
  useRepeaterField,
  useSelectField
} from '@modbros/dashboard-sdk'
import { format12h, format24h, formatDate } from '../../utils/metricUtils'
import LinkItem from './LinkItem'

function useDateFormat() {
  const selectedTimeFormat = useSelectField({
    field: 'time_format',
    defaultValue: '24h'
  })
  const selectedDateFormat = useSelectField({
    field: 'date_format',
    defaultValue: 'Y-M-D'
  })
  const dateSeparator = useSelectField({
    field: 'date_separator',
    defaultValue: '-'
  })
  const hideSeconds = useCheckboxField({ field: 'hide_seconds' })
  const hideDate = useCheckboxField({ field: 'hide_date' })
  const hideTime = useCheckboxField({ field: 'hide_time' })

  const dateFormat = hideDate
    ? ''
    : formatDate(selectedDateFormat, dateSeparator)
  const timeFormat = hideTime
    ? ''
    : selectedTimeFormat === '12h'
    ? format12h(hideSeconds)
    : format24h(hideSeconds)

  return { dateFormat, timeFormat }
}

const LinkList: FunctionComponent = () => {
  const items = useRepeaterField({ field: 'links' })

  const titleColor = useColorField({
    field: 'title_color',
    defaultColor: '#ffffff'
  })
  const titleFont = useFontField({ field: 'title_font' })
  const titleFontSize = useNumberField({ field: 'title_font_size' })
  const titleTruncation = useSelectField({
    field: 'title_truncation',
    defaultValue: 'none'
  })

  const descriptionColor = useColorField({
    field: 'description_color',
    defaultColor: '#aaaaaa'
  })
  const descriptionFont = useFontField({ field: 'description_font' })
  const descriptionFontSize = useNumberField({ field: 'description_font_size' })
  const descriptionTruncation = useSelectField({
    field: 'description_truncation',
    defaultValue: 'none'
  })

  const dateColor = useColorField({
    field: 'date_color',
    defaultColor: '#888888'
  })
  const dateFontSize = useNumberField({
    field: 'date_font_size',
    defaultValue: 12
  })
  const { dateFormat, timeFormat } = useDateFormat()

  const showDivider = useCheckboxField({ field: 'show_divider' })
  const dividerColor = useColorField({
    field: 'divider_color',
    defaultColor: '#444444'
  })
  const dividerWidth = useNumberField({
    field: 'divider_width',
    defaultValue: 1
  })

  const itemGap = useNumberField({ field: 'item_gap' })

  if (!items || items.length === 0) {
    return (
      <MissingConfigPlaceholder text={'Please add at least one list item'} />
    )
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        overflow: 'auto',
        boxSizing: 'border-box'
      }}
    >
      <Repeater field={'links'}>
        {(_item, index) => (
          <LinkItem
            key={index}
            titleColor={titleColor}
            titleFont={titleFont}
            titleFontSize={titleFontSize}
            titleTruncation={titleTruncation}
            descriptionColor={descriptionColor}
            descriptionFont={descriptionFont}
            descriptionFontSize={descriptionFontSize}
            descriptionTruncation={descriptionTruncation}
            dateColor={dateColor}
            dateFontSize={dateFontSize}
            dateFormat={dateFormat}
            timeFormat={timeFormat}
            showDivider={showDivider}
            dividerColor={dividerColor}
            dividerWidth={dividerWidth}
            itemGap={itemGap}
            showDate={Boolean(dateFormat) || Boolean(timeFormat)}
            isLast={index === items.length - 1}
          />
        )}
      </Repeater>
    </div>
  )
}

export default LinkList
