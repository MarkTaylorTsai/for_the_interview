import moment from 'moment'

export default function DateTime({ datetime }) {
  const date = moment(datetime)

  return (
    <div id="dateTime">
      <h1 aria-label={date.format('YYYY 年 M 月 D 日')}>
        <span id="year">{date.format('YYYY')}</span>
        <br />
        <span id="month">
          {date.format('MM')}
          <span id="moon">月</span>
        </span>
        <br />
        <span id="day">{date.format('DD')}</span>
      </h1>
    </div>
  )
}
