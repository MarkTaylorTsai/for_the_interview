import { getDateParts } from '../lib/time'

interface DateTimeProps {
  datetime: Date
}

export default function DateTime({ datetime }: DateTimeProps) {
  const date = getDateParts(datetime)

  return (
    <div id="dateTime">
      <h1>
        <span className="visually-hidden">{date.label}</span>
        <span aria-hidden="true">
          <span id="year">{date.year}</span>
          <br />
          <span id="month">
            {date.month}
            <span id="moon">月</span>
          </span>
          <br />
          <span id="day">{date.day}</span>
        </span>
      </h1>
    </div>
  )
}
