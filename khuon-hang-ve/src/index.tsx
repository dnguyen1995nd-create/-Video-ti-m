import {Composition, registerRoot} from 'remotion';
import noiDung from '../noi-dung.json';
import {FPS, HangVe, moc} from './hang-ve';
import {HopBanh} from './hop-banh';
import {DongCua} from './dong-cua';
import {DAI_TAP_4, Tap4} from './tap-4';

registerRoot(() => <>
  <Composition id="HangVe" component={HangVe} defaultProps={noiDung} width={1080} height={1920} fps={FPS} durationInFrames={720} calculateMetadata={({props}) => ({durationInFrames: moc(props).b[6]})} />
  <Composition id="HopBanh" component={HopBanh} width={1080} height={1920} fps={FPS} durationInFrames={738} />
  <Composition id="Tap4" component={Tap4} width={1080} height={1920} fps={FPS} durationInFrames={DAI_TAP_4} />
  <Composition id="DongCua" component={DongCua} defaultProps={{sap: 2.8}} width={1080} height={1920} fps={FPS} durationInFrames={190} />
</>);
