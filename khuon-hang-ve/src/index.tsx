import {Composition, registerRoot} from 'remotion';
import noiDung from '../noi-dung.json';
import {FPS, HangVe, moc} from './hang-ve';
import {HopBanh} from './hop-banh';

registerRoot(() => <>
  <Composition id="HangVe" component={HangVe} defaultProps={noiDung} width={1080} height={1920} fps={FPS} durationInFrames={720} calculateMetadata={({props}) => ({durationInFrames: moc(props).b[6]})} />
  <Composition id="HopBanh" component={HopBanh} width={1080} height={1920} fps={FPS} durationInFrames={618} />
</>);
