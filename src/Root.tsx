import React from 'react';
import {Composition} from 'remotion';
import {FPS, Video, duracaoTotal, duracaoVideo} from './Video';
import type {Roteiro, Timing} from './tipos';
import {ROTEIROS} from './roteiros';

export const RemotionRoot: React.FC = () => (
	<>
		{ROTEIROS.map((r) => (
			<Composition
				key={r.slug}
				id={r.slug.replace(/^\d{4}-\d{2}-\d{2}-/, '')}
				component={Video}
				durationInFrames={duracaoTotal(r)}
				fps={FPS}
				width={1080}
				height={1920}
				defaultProps={{roteiro: r, storyboard: false, timing: null as Timing | null}}
				calculateMetadata={({props}) => ({durationInFrames: duracaoVideo(props.roteiro as Roteiro, props.timing as Timing | null)})}
			/>
		))}
	</>
);
