import {Select} from '@base-ui/react/select';
import {Check, ChevronDown, Layers} from 'lucide-react';
import kumparan from '../assets/channels/kumparan.png';
import instagram from '../assets/channels/instagram.svg';
import tiktok from '../assets/channels/tiktok.svg';
import threads from '../assets/channels/threads.svg';
import {channels} from './publication.js';
import './publication-channel.css';

const allChannels = ['', ...channels];
const logos = {Website: '/favicon.ico', Kumparan: kumparan, Instagram: instagram, TikTok: tiktok, Threads: threads};

export function ChannelName({channel}) {
  if (channel === '') return <span className="rd-channel-name"><Layers size={20} aria-hidden="true"/>Semua kanal</span>;
  return <span className="rd-channel-name">
    {logos[channel] && <img src={logos[channel]} alt="" width="20" height="20"/>}{channel}
  </span>;
}

export default function PublicationChannelSelect({defaultValue, portalContainer, includeAll = false, value, onValueChange}) {
  const options = includeAll ? allChannels : channels;
  return <div className="rd-channel-field">
    <Select.Root name="channel" value={value} onValueChange={onValueChange} defaultValue={defaultValue ?? options[0]} items={options}>
      <Select.Label>Kanal</Select.Label>
      <Select.Trigger className="rd-channel-trigger">
        <Select.Value>{channel => <ChannelName channel={channel}/>}</Select.Value>
        <ChevronDown size={16} aria-hidden="true"/>
      </Select.Trigger>
      <Select.Portal container={portalContainer}>
        <Select.Positioner className="rd-channel-positioner" sideOffset={4} alignItemWithTrigger={false}>
          <Select.Popup className="rd-channel-popup">
            <Select.List>{options.map(channel => <Select.Item key={channel} value={channel} className="rd-channel-option">
              <Select.ItemText><ChannelName channel={channel}/></Select.ItemText>
              <Select.ItemIndicator><Check size={16} aria-hidden="true"/></Select.ItemIndicator>
            </Select.Item>)}</Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  </div>;
}
