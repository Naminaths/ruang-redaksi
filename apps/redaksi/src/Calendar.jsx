import {useState} from 'react';
import {CalendarDays, ChevronLeft, ChevronRight} from 'lucide-react';
import {Button} from './components/ui/button';
import PublicationChannelSelect, {ChannelName} from './PublicationChannelSelect.jsx';
import {visibleTasks} from './model.js';
import {publicationStatus} from './publication.js';
import './calendar.css';

const monthLabel = new Intl.DateTimeFormat('id-ID', {month:'long', year:'numeric', timeZone:'UTC'});
const dayLabel = new Intl.DateTimeFormat('id-ID', {weekday:'long', day:'numeric', month:'long', timeZone:'UTC'});
const weekdays = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const parse = day => new Date(day + 'T00:00:00Z');

export default function Calendar({tasks, memberId, today, loading, onOpen}) {
  const [month, setMonth] = useState(today.slice(0, 7));
  const [selected, setSelected] = useState('');
  const [channel, setChannel] = useState('');
  const first = parse(month + '-01');
  const last = new Date(first);
  last.setUTCMonth(last.getUTCMonth() + 1, 0);
  const firstColumn = (first.getUTCDay() + 6) % 7;
  const gridLength = Math.ceil((firstColumn + last.getUTCDate()) / 7) * 7;
  const monthTitle = monthLabel.format(first);
  const groups = new Map();

  for (const task of visibleTasks(tasks, memberId)) {
    for (const product of task.products ?? []) {
      const date = product.published?.date ?? product.target;
      if (!date.startsWith(month + '-') || (channel && channel !== product.channel)) continue;
      if (!groups.has(date)) groups.set(date, []);
      groups.get(date).push({task, product});
    }
  }

  const dates = [...groups.keys()].filter(date => !selected || selected === date).sort();
  const productCount = dates.reduce((total, date) => total + groups.get(date).length, 0);

  function move(offset) {
    const next = new Date(first);
    next.setUTCMonth(first.getUTCMonth() + offset);
    setMonth(next.toISOString().slice(0, 7));
    setSelected('');
  }

  return (
    <div className="cal">
      <section className="lp-panel cal-board" aria-labelledby="cal-month-heading">
        <header className="cal-tools">
          <div className="cal-month">
            <h2 id="cal-month-heading" aria-live="polite">{monthTitle}</h2>
            <div className="cal-month-nav" role="group" aria-label="Navigasi bulan">
              <Button type="button" variant="outline" size="icon" aria-label="Bulan sebelumnya" onClick={() => move(-1)}>
                <ChevronLeft aria-hidden="true"/>
              </Button>
              <Button type="button" variant="outline" size="icon" aria-label="Bulan berikutnya" onClick={() => move(1)}>
                <ChevronRight aria-hidden="true"/>
              </Button>
            </div>
          </div>
          <PublicationChannelSelect includeAll value={channel} onValueChange={setChannel}/>
        </header>
        <div className="cal-grid" role="group" aria-labelledby="cal-month-heading">
          {weekdays.map(name => <span className="cal-weekday" key={name} aria-hidden="true">{name}</span>)}
          {Array.from({length:gridLength}, (_, index) => {
            const number = index - firstColumn + 1;
            if (number < 1 || number > last.getUTCDate()) {
              return <span key={'outside-' + index} aria-hidden="true"/>;
            }

            const date = month + '-' + String(number).padStart(2, '0');
            const count = groups.get(date)?.length ?? 0;

            return (
              <Button type="button" className="cal-day" variant="ghost" key={date}
                aria-label={dayLabel.format(parse(date)) + ', ' + count + ' produk'}
                aria-current={date === today ? 'date' : undefined}
                aria-pressed={selected === date}
                aria-controls="cal-results"
                data-products={count > 0 ? '' : undefined}
                onClick={() => setSelected(date)}>
                <span className="cal-date-number">{number}</span>
                {count > 0 && <span className="cal-count" aria-hidden="true">
                  {count > 99 ? '99+' : count}<span className="cal-count-label"> produk</span>
                </span>}
              </Button>
            );
          })}
        </div>
        <div className="cal-key">
          <span><span className="cal-key-today" aria-hidden="true"/>Hari ini</span>
          <span><span className="cal-key-products" aria-hidden="true"/>Ada produk</span>
        </div>
      </section>

      <section className="lp-panel cal-list" id="cal-results" aria-labelledby="cal-results-heading" aria-live="polite" aria-busy={loading}>
        <header className="cal-list-heading">
          <div>
            <h2 id="cal-results-heading">
              {selected ? <time dateTime={selected}>{dayLabel.format(parse(selected))}</time> : 'Produk ' + monthTitle}
            </h2>
            {!loading && productCount > 0 && <p>{productCount} produk</p>}
          </div>
          {selected && <Button type="button" variant="outline" onClick={() => setSelected('')}>Lihat sebulan</Button>}
        </header>
        {loading && <p className="cal-list-state">Memuat produk…</p>}
        {!loading && !dates.length && <div className="cal-list-state">
          <CalendarDays aria-hidden="true"/>
          <p>Belum ada produk untuk {selected ? 'tanggal' : 'bulan'} dan kanal ini.</p>
        </div>}
        {dates.map(date => (
          <div className="cal-group" key={date}>
            {!selected && <h3><time dateTime={date}>{dayLabel.format(parse(date))}</time></h3>}
            <ul className="cal-products">
              {groups.get(date).map(({task, product}) => {
                const status = publicationStatus(task, product);
                return (
                  <li className="cal-row" key={task.id + ':' + product.id}>
                    <div className="cal-product">
                      <strong>{product.title}</strong>
                      <span className="cal-meta">
                        <ChannelName channel={product.channel}/>
                        <span className="cal-status" data-status={status}>{status}</span>
                        <span>{product.published ? 'Tanggal tayang' : 'Tanggal target'}</span>
                      </span>
                    </div>
                    <Button type="button" variant="outline" aria-label={'Buka tugas ' + task.title + ' untuk ' + product.title} onClick={() => onOpen(task)}>
                      Buka tugas<ChevronRight aria-hidden="true"/>
                    </Button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
