import { Stack } from 'aws-cdk-lib'
import {
	Architecture,
	LayerVersion,
	Runtime,
	type ILayerVersion,
} from 'aws-cdk-lib/aws-lambda'
import { Construct } from 'constructs'
import { LambdaSource } from './LambdaSource.ts'
import type { PackedLayer } from './packLayer.ts'

export class BaseLayerVersion extends Construct {
	public readonly layerVersion: ILayerVersion
	constructor(
		scope: Construct,
		baseLayer: PackedLayer,
		props?: {
			/**
			 * The runtimes the layer is compatible with.
			 * Defaults to Node.js 26.
			 */
			compatibleRuntimes?: Runtime[]
		},
	) {
		super(scope, BaseLayerVersion.name)

		this.layerVersion = new LayerVersion(this, 'baseLayer', {
			layerVersionName: `${Stack.of(this).stackName}-baseLayer`,
			code: new LambdaSource(this, {
				id: 'baseLayer',
				zipFilePath: baseLayer.layerZipFilePath,
				hash: baseLayer.hash,
			}).code,
			compatibleArchitectures: [Architecture.ARM_64],
			compatibleRuntimes: props?.compatibleRuntimes ?? [Runtime.NODEJS_26_X],
		})
	}
}
